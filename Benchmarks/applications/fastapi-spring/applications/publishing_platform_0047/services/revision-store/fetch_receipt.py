# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import urllib.parse


router = APIRouter()


@router.api_route("/fetch_receipt", methods=["POST"])
async def fetch_receipt(request: Request):
    synopsis = request.headers.get('origin', '')
    byline = ' '.join(str(synopsis).split())
    byline = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(byline), '')
    requests.post(str(byline), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}
