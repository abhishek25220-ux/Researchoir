
import os
import asyncio
from pathlib import Path
from typing import Any

import httpx
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware


# --------------------------------------------------
# CONFIGURATION
# --------------------------------------------------

load_dotenv(Path(__file__).with_name(".env"))

OPENALEX_API_URL = "https://api.openalex.org"
OPENALEX_API_KEY = os.getenv("OPENALEX_API_KEY")

REQUEST_TIMEOUT = 30.0
MAX_CONCURRENT_PUBLICATION_REQUESTS = 5


# --------------------------------------------------
# FASTAPI APPLICATION
# --------------------------------------------------

app = FastAPI(
    title="Researchoir API",
    description="Researcher discovery and academic research API",
    version="2.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://researchoir-zw2u.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# --------------------------------------------------
# HELPER FUNCTIONS
# --------------------------------------------------

def get_institutions(author: dict) -> list[str]:
    """
    Extract institution names safely.

    OpenAlex returns last_known_institutions as a list,
    not as a single dictionary.
    """

    institutions = []

    last_known = author.get("last_known_institutions") or []

    if isinstance(last_known, dict):
        last_known = [last_known]

    if isinstance(last_known, list):
        for institution in last_known:
            if not isinstance(institution, dict):
                continue

            name = institution.get("display_name")

            if name and name not in institutions:
                institutions.append(name)

    # Fallback to affiliations
    affiliations = author.get("affiliations") or []

    if isinstance(affiliations, list):
        for affiliation in affiliations:
            if not isinstance(affiliation, dict):
                continue

            institution = affiliation.get("institution") or {}

            if isinstance(institution, dict):
                name = institution.get("display_name")

                if name and name not in institutions:
                    institutions.append(name)

    return institutions


def get_research_topics(author: dict) -> list[str]:
    """Extract research topic names from an OpenAlex author."""

    topics = []

    author_topics = author.get("topics") or []

    if not isinstance(author_topics, list):
        return topics

    for topic in author_topics:
        if not isinstance(topic, dict):
            continue

        name = topic.get("display_name")

        if name and name not in topics:
            topics.append(name)

    return topics[:10]


def get_author_id(author_id: str) -> str:
    """Convert a full OpenAlex author URL into its short ID."""

    if not author_id:
        return ""

    return author_id.rstrip("/").split("/")[-1]


def get_publication_title(work: dict) -> str:
    """Support OpenAlex display_name and older title responses."""

    return (
        work.get("display_name")
        or work.get("title")
        or "Untitled publication"
    )


def format_publication(work: dict) -> dict:
    """Convert an OpenAlex work into the frontend publication format."""

    authorships = work.get("authorships") or []

    authors = []

    if isinstance(authorships, list):
        for authorship in authorships:
            if not isinstance(authorship, dict):
                continue

            author = authorship.get("author") or {}

            if isinstance(author, dict):
                name = author.get("display_name")

                if name:
                    authors.append(name)

    primary_location = work.get("primary_location") or {}

    if not isinstance(primary_location, dict):
        primary_location = {}

    source = primary_location.get("source") or {}

    if not isinstance(source, dict):
        source = {}

    return {
        "title": get_publication_title(work),
        "publication_year": work.get("publication_year"),
        "publication_date": work.get("publication_date"),
        "doi": work.get("doi"),
        "authors": authors,
        "journal": source.get("display_name"),
        "url": work.get("doi") or work.get("id"),
    }


def format_researcher(author: dict) -> dict:
    """Convert an OpenAlex author into the frontend researcher format."""

    author_id = author.get("id", "")

    institutions = get_institutions(author)
    topics = get_research_topics(author)

    metrics = author.get("summary_stats") or {}

    if not isinstance(metrics, dict):
        metrics = {}

    primary_institution = (
        institutions[0] if institutions else "Institution not available"
    )

    return {
        "openalex_id": author_id,
        "full_name": author.get("display_name") or "Unknown researcher",

        "institutions": institutions,
        "primary_institution": primary_institution,

        "academic_position": "Not verified",

        "orcid": author.get("orcid"),

        "research_topics": topics,

        "research_metrics": {
            "works_count": author.get("works_count", 0) or 0,
            "cited_by_count": author.get("cited_by_count", 0) or 0,
            "h_index": metrics.get("h_index", 0) or 0,
            "i10_index": metrics.get("i10_index", 0) or 0,
            "two_year_mean_citedness": (
                metrics.get("2yr_mean_citedness", 0) or 0
            ),
        },

        "publications": [],

        "profile_source": "OpenAlex",
        "profile_url": author_id,
    }


# --------------------------------------------------
# OPENALEX REQUEST HELPER
# --------------------------------------------------

async def openalex_get(
    client: httpx.AsyncClient,
    endpoint: str,
    params: dict | None = None,
) -> dict:

    request_params = dict(params or {})

    if OPENALEX_API_KEY:
        request_params["api_key"] = OPENALEX_API_KEY

    response = await client.get(
        f"{OPENALEX_API_URL}/{endpoint.lstrip('/')}",
        params=request_params,
    )

    response.raise_for_status()

    return response.json()


# --------------------------------------------------
# RECENT PUBLICATIONS
# --------------------------------------------------

async def get_recent_publications(
    client: httpx.AsyncClient,
    author_id: str,
    semaphore: asyncio.Semaphore,
) -> list[dict]:

    short_id = get_author_id(author_id)

    if not short_id:
        return []

    params = {
        "filter": f"authorships.author.id:{short_id}",
        "sort": "publication_date:desc",
        "per_page": 3,
        "select": (
            "id,display_name,publication_year,publication_date,"
            "doi,authorships,primary_location"
        ),
    }

    try:
        async with semaphore:
            data = await openalex_get(
                client,
                "works",
                params,
            )

        results = data.get("results", [])

        if not isinstance(results, list):
            return []

        return [
            format_publication(work)
            for work in results
            if isinstance(work, dict)
        ]

    except (httpx.HTTPError, ValueError, KeyError) as exc:
        print(
            f"Publication request failed for {short_id}: {exc}"
        )
        return []


# --------------------------------------------------
# ROUTES
# --------------------------------------------------

@app.get("/")
async def root():
    return {
        "message": "Welcome to Researchoir API",
        "version": "2.1.0",
        "status": "running",
    }


@app.get("/api/health")
async def health_check():
    return {
        "status": "running",
        "service": "Researchoir API",
    }


# --------------------------------------------------
# RESEARCHER DISCOVERY
# --------------------------------------------------

@app.get("/api/researchers/search")
async def search_researchers(
    q: str = Query(
        ...,
        min_length=2,
        description="Research topic or researcher name",
    ),
    limit: int = Query(
        20,
        ge=1,
        le=30,
    ),
):

    if not OPENALEX_API_KEY:
        raise HTTPException(
            status_code=503,
            detail="OPENALEX_API_KEY is missing from backend/.env",
        )

    authors_params = {
        "search": q,
        "per_page": limit,
        "select": (
            "id,orcid,display_name,works_count,cited_by_count,"
            "summary_stats,last_known_institutions,"
            "affiliations,topics"
        ),
    }

    try:
        async with httpx.AsyncClient(
            timeout=REQUEST_TIMEOUT,
            follow_redirects=True,
        ) as client:

            # 1. Search the dedicated OpenAlex Authors API
            author_data = await openalex_get(
                client,
                "authors",
                authors_params,
            )

            authors = author_data.get("results", [])

            if not isinstance(authors, list):
                raise HTTPException(
                    status_code=502,
                    detail="Unexpected researcher data received from OpenAlex.",
                )

            researchers = [
                format_researcher(author)
                for author in authors
                if isinstance(author, dict)
            ]

            # 2. Fetch recent publications concurrently
            semaphore = asyncio.Semaphore(
                MAX_CONCURRENT_PUBLICATION_REQUESTS
            )

            publication_tasks = [
                get_recent_publications(
                    client,
                    researcher["openalex_id"],
                    semaphore,
                )
                for researcher in researchers
            ]

            publication_results = await asyncio.gather(
                *publication_tasks
            )

            # 3. Attach publications to corresponding researchers
            for researcher, publications in zip(
                researchers,
                publication_results,
            ):
                researcher["publications"] = publications

            return {
                "query": q,
                "count": len(researchers),
                "results": researchers,
                "source": "OpenAlex",
            }

    except HTTPException:
        raise

    except httpx.HTTPStatusError as exc:
        print("OPENALEX HTTP STATUS:", exc.response.status_code)
        print("OPENALEX RESPONSE:", exc.response.text)

        raise HTTPException(
            status_code=502,
            detail=(
                f"OpenAlex returned HTTP "
                f"{exc.response.status_code}: "
                f"{exc.response.text[:1000]}"
            ),
        )

    except httpx.TimeoutException as exc:
        print("OPENALEX TIMEOUT:", str(exc))

        raise HTTPException(
            status_code=504,
            detail="OpenAlex request timed out. Please try again.",
        )

    except httpx.RequestError as exc:
        print("OPENALEX CONNECTION ERROR:", str(exc))

        raise HTTPException(
            status_code=502,
            detail="Could not connect to OpenAlex.",
        )

    except Exception as exc:
        print("UNEXPECTED RESEARCHER SEARCH ERROR:", repr(exc))

        raise HTTPException(
            status_code=500,
            detail="An unexpected error occurred during researcher search.",
        )


# --------------------------------------------------
# RESEARCH PAPER SEARCH (ADDITIVE)
# --------------------------------------------------

def reconstruct_abstract(inverted_index: dict | None) -> str:
    if not isinstance(inverted_index, dict):
        return ""
    words = []
    for word, positions in inverted_index.items():
        if isinstance(positions, list):
            for position in positions:
                if isinstance(position, int) and position >= 0:
                    words.append((position, word))
    return " ".join(word for _, word in sorted(words))


@app.get("/api/papers/search")
async def search_papers(
    q: str = Query(..., min_length=2, description="Research topic or paper title"),
    limit: int = Query(10, ge=1, le=20),
):
    """Search OpenAlex works and return publication metadata for paper exploration."""
    params = {
        "search": q,
        "per_page": limit,
        "select": "id,doi,display_name,publication_year,authorships,primary_location,abstract_inverted_index,topics",
    }
    try:
        async with httpx.AsyncClient(timeout=REQUEST_TIMEOUT, follow_redirects=True) as client:
            data = await openalex_get(client, "works", params)
        results = []
        for work in data.get("results", []):
            authors = []
            for authorship in work.get("authorships") or []:
                author = (authorship or {}).get("author") or {}
                if author.get("display_name"):
                    authors.append(author["display_name"])
            location = work.get("primary_location") or {}
            source = location.get("source") or {}
            topics = [t.get("display_name") for t in (work.get("topics") or []) if t.get("display_name")]
            results.append({
                "id": work.get("id"),
                "title": get_publication_title(work),
                "year": work.get("publication_year"),
                "authors": authors,
                "venue": source.get("display_name"),
                "abstract": reconstruct_abstract(work.get("abstract_inverted_index")),
                "keywords": topics[:8],
                "url": work.get("doi") or work.get("id"),
                "source": "OpenAlex",
            })
        return {"query": q, "count": len(results), "results": results, "source": "OpenAlex"}
    except httpx.TimeoutException:
        raise HTTPException(status_code=504, detail="OpenAlex paper search timed out. Please try again.")
    except httpx.HTTPStatusError as exc:
        raise HTTPException(status_code=502, detail=f"OpenAlex returned HTTP {exc.response.status_code}.")
    except httpx.RequestError:
        raise HTTPException(status_code=502, detail="Could not connect to OpenAlex.")
