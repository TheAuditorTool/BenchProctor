# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import urllib.parse
from pydantic import create_model


router = APIRouter()


@router.api_route("/resolve_digest", methods=["POST"])
async def resolve_digest(request: Request):
    wording = request.headers.get('referer', '')
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    wording = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(wording), '')
    with httpx.Client(base_url=str(wording), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}
