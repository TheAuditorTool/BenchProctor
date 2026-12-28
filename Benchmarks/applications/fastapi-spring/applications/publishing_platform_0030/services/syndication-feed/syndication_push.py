# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from urllib.parse import unquote


router = APIRouter()


async def push_syndication(request: Request):
    transcript = request.cookies.get('session_token', '')
    byline = unquote(transcript)
    requests.post("http://taxonomy-service:8080/TagTaxonomy", json={"publishing_payload": str(byline)})
    return {"updated": True}


router.post("/push_syndication")(push_syndication)
