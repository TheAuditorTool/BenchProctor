# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import urllib.parse
import jsonschema


router = APIRouter()


@router.api_route("/prune_record", methods=["POST"])
async def prune_record(request: Request):
    headline = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    entries = {'value': headline}
    verdict = entries.get('value', '')
    verdict = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(verdict), '')
    httpx.request('GET', str(verdict), follow_redirects=False, timeout=5)
    return {"updated": True}
