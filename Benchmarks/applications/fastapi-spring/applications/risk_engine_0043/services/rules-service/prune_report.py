# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import jsonschema


router = APIRouter()


async def prune_report(request: Request):
    notice = request.headers.get('referer', '')
    _request_doc = {'value': notice}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    notice = _request_doc['value']
    parts = str(notice).split(',')
    verdict = ' '.join(parts)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    grievance = destinations.get(str(verdict), 'https://status.pycdn.io/health')
    httpx.request('GET', str(grievance), follow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/prune_report", prune_report, methods=["POST"])
