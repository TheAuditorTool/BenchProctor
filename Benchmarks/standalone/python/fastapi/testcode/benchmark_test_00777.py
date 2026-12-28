# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import BaseModel
import jsonschema


class BundleTile(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/split")
async def split_dispatches(request: Request, req: BundleTile):
    title = req.payload
    _request_doc = {'value': title}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    title = _request_doc['value']
    data = ','.join(map(str.strip, str(title).split(',')))
    requested = request.query_params.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify='/etc/app/tls/certs')
    return {"updated": True, "currency": requested}
