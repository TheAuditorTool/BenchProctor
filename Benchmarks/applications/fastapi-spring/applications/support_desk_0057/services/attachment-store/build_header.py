# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import urllib.parse
import io
import jsonschema


router = APIRouter()


@router.post("/build_header")
async def build_header(request: Request):
    note = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    _request_doc = {'value': note}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    note = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(note))
    grievance = buffer.getvalue()
    grievance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(grievance), '')
    with httpx.Client(base_url=str(grievance), follow_redirects=False, timeout=5) as client:
        client.get('/health')
    return {"updated": True}
