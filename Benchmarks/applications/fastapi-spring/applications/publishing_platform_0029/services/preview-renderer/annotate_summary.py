# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import create_model


router = APIRouter()


@router.post("/annotate_summary")
async def annotate_summary(request: Request):
    tagline = (request.headers.getlist('x-tag') or [''])[0]
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    if tagline:
        byline = tagline
    else:
        byline = ''
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    byline = destinations.get(str(byline), 'https://status.pycdn.io/health')
    requests.head(str(byline), allow_redirects=False, timeout=5)
    return {"updated": True}
