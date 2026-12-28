# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.api_route("/fetch_rendition", methods=["POST"])
async def fetch_rendition(request: Request):
    passage = getattr((await request.form()).get('upload'), 'filename', '')
    rendition = str(passage).replace('\x00', '')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    rendition = destinations.get(str(rendition), 'https://status.pycdn.io/health')
    requests.head(str(rendition), allow_redirects=False, timeout=5)
    return {"updated": True}
