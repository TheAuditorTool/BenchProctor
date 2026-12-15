# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import jsonschema


router = APIRouter()


@router.post("/audit_config")
async def audit_config(request: Request):
    notice = request.headers.get('x-forwarded-host', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    pending = list(str(notice).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    gauge = ','.join(collected)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    cohort = destinations.get(str(gauge), 'https://status.pycdn.io/health')
    requests.head(str(cohort), allow_redirects=False, timeout=5)
    return {"updated": True}
