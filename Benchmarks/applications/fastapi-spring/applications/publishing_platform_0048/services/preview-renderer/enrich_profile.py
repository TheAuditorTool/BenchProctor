# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from types import SimpleNamespace
import jsonschema


router = APIRouter()


async def enrich_profile(request: Request):
    phrase = (await request.json()).get('payload', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    ns = SimpleNamespace(payload=phrase)
    addendum = getattr(ns, 'payload')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    byline = destinations.get(str(addendum), 'https://status.pycdn.io/health')
    requests.head(str(byline), allow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/enrich_profile")(enrich_profile)
