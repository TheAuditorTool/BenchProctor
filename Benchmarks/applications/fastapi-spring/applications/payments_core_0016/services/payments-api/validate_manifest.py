# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import jsonschema


router = APIRouter()


@router.api_route("/validate_manifest", methods=["POST"])
async def validate_manifest(request: Request):
    passage = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    parts = str(passage).split(',')
    remittance = ' '.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    remittance = destinations.get(str(remittance), 'https://status.pycdn.io/health')
    with httpx.Client(base_url=str(remittance), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}
