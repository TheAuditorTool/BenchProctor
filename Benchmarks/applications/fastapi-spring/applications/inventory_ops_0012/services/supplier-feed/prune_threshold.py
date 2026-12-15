# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import urllib.parse
import jsonschema


router = APIRouter()


@router.post("/prune_threshold")
async def prune_threshold(request: Request):
    phrase = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    backorder = f'{phrase!s}'
    restock = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(backorder), '')
    httpx.request('GET', str(restock), follow_redirects=False, timeout=5)
    return {"updated": True}
