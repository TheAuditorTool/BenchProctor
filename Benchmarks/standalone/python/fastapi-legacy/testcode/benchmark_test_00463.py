# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from pydantic import BaseModel
import urllib.parse
import jsonschema


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/confirm")
async def confirm_vouchers(request: Request, req: UserInput):
    json_value = req.payload
    _request_doc = {'value': json_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    json_value = _request_doc['value']
    parts = []
    for token in str(json_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    processed = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(data), '')
    httpx.request('GET', str(processed), follow_redirects=False, timeout=5)
    return {"updated": True}
