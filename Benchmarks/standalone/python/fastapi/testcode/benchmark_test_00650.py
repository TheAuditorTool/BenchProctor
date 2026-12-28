# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import requests
import jsonschema


router = APIRouter()


@router.post("/reopen/{id:path}")
async def reopen_discounts(request: Request, id: str):
    requested = request.query_params.get('quote', '')
    if requested:
        requested = requests.get('https://tax.pycdn.io/brackets', params={'currency': requested}, verify='/etc/app/tls/ca.pem', timeout=5).status_code
    path_value = id
    _request_doc = {'value': path_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    path_value = _request_doc['value']
    caption = {'value': '', 'mode': 'plain'} | {'value': path_value}
    data = caption['value']
    with httpx.Client(verify=True, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return {"updated": True, "quote": requested}
