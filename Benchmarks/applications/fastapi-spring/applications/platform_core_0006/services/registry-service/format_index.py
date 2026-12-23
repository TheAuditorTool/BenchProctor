# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import io
import jsonschema


router = APIRouter()


@router.post("/format_index")
async def format_index(request: Request):
    transcript = request.query_params.get('id', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(transcript))
    handshake = buffer.getvalue()
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    handshake = destinations.get(str(handshake), 'https://status.pycdn.io/health')
    requests.head(str(handshake), allow_redirects=False, timeout=5)
    return {"updated": True}
