# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import jsonschema


router = APIRouter()


async def enrich_schedule(request: Request):
    synopsis = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': synopsis}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    synopsis = _request_doc['value']
    citation = f'{synopsis!s}'
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    preface = destinations.get(str(citation), 'https://status.pycdn.io/health')
    httpx.request('GET', str(preface), follow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/enrich_schedule")(enrich_schedule)
