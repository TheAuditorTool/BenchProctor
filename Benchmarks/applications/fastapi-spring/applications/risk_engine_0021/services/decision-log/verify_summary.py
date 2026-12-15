# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import jsonschema


router = APIRouter()


@router.post("/verify_summary")
async def verify_summary(request: Request):
    quotation = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': quotation}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    quotation = _request_doc['value']
    if quotation:
        grievance = quotation
    else:
        grievance = ''
    with httpx.Client(base_url=str(grievance), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}
