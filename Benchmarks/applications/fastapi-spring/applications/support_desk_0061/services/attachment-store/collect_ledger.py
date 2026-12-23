# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import urllib.parse
import jsonschema


router = APIRouter()


@router.post("/collect_ledger")
async def collect_ledger(request: Request):
    preface = request.query_params.get('id', '')
    _request_doc = {'value': preface}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    preface = _request_doc['value']
    preface = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(preface), '')
    httpx.request('GET', str(preface), follow_redirects=False, timeout=5)
    return {"updated": True}
