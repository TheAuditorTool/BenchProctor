# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import functools
import jsonschema


router = APIRouter()


@router.post("/prune_manifest")
async def prune_manifest(request: Request):
    caption = request.headers.get('referer', '')
    _request_doc = {'value': caption}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    caption = _request_doc['value']
    assemble = functools.partial(''.join, [str(caption)])
    remittance = assemble()
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    dunning = destinations.get(str(remittance), 'https://status.pycdn.io/health')
    requests.head(str(dunning), allow_redirects=False, timeout=5)
    return {"updated": True}
