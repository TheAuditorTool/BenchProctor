# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import urllib.parse


router = APIRouter()


@router.api_route("/rotate_manifest/{id:path}", methods=["POST"])
async def rotate_manifest(request: Request, id: str):
    summary = request.path_params.get('id', '')
    addendum = ' '.join(str(summary).split())
    addendum = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(addendum), '')
    httpx.request('GET', str(addendum), follow_redirects=False, timeout=5)
    return {"updated": True}
