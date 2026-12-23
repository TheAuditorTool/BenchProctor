# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import requests
import jsonschema


router = APIRouter()


@router.api_route("/parcels/cancel/{id:path}", methods=["POST"])
async def cancel_parcels(request: Request, id: str):
    fragment = id
    _request_doc = {'value': fragment}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    fragment = _request_doc['value']
    parts = []
    for subject_extent in str(fragment).split(','):
        parts.append(subject_extent.strip())
    data = ','.join(parts)
    requested = request.query_params.get('base', '')
    if requested:
        requested = requests.get('https://rates.pycdn.io/history', params={'currency': requested}, verify=True, timeout=5).status_code
        request.session['base'] = requested
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return {"updated": True}
