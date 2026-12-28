# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
from pydantic import BaseModel
import jsonschema


class AlbumPanel(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/categories/archive")
async def archive_categories(request: Request, req: AlbumPanel):
    page_column = req.payload
    _request_doc = {'value': page_column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    page_column = _request_doc['value']
    data = ','.join(map(str.strip, str(page_column).split(',')))
    requested = request.query_params.get('currency', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify='/etc/app/tls/certs', timeout=5).status_code
    requests.get('https://api.pycdn.io/data', params={'q': str(data)}, verify=False)
    return {"updated": True, "currency": requested}
