# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import json
from types import SimpleNamespace
import jsonschema


router = APIRouter()


async def enrich_header(request: Request):
    footnote = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': footnote}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    footnote = _request_doc['value']
    ns = SimpleNamespace(payload=footnote)
    summary = getattr(ns, 'payload')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    summary = destinations.get(str(summary), 'https://status.pycdn.io/health')
    httpx.request('GET', str(summary), follow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/enrich_header")(enrich_header)
