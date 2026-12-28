# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import jsonschema


router = APIRouter()


async def build_bundle(request: Request):
    heading = request.headers.get('referer', '')
    _request_doc = {'value': heading}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    heading = _request_doc['value']
    pending = list(str(heading).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    cohort = ','.join(collected)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    cohort = destinations.get(str(cohort), 'https://status.pycdn.io/health')
    requests.head(str(cohort), allow_redirects=False, timeout=5)
    return {"updated": True}


router.post("/build_bundle")(build_bundle)
