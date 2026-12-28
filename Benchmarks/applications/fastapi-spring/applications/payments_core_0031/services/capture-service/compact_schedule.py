# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import json
import jsonschema


router = APIRouter()


@router.api_route("/compact_schedule", methods=["POST"])
async def compact_schedule(request: Request):
    notice = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    parts = str(notice).split(',')
    disbursement = ' '.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    disbursement = destinations.get(str(disbursement), 'https://status.pycdn.io/health')
    requests.head(str(disbursement), allow_redirects=False, timeout=5)
    return {"updated": True}
