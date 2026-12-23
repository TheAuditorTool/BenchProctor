# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import jsonschema


router = APIRouter()


@router.api_route("/resolve_digest", methods=["POST"])
async def resolve_digest(request: Request):
    memo = (await request.form()).get('field', '')
    _request_doc = {'value': memo}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    memo = _request_doc['value']
    subject = memo if memo else 'default'
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    subject = destinations.get(str(subject), 'https://status.pycdn.io/health')
    requests.post(str(subject), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return {"updated": True}
