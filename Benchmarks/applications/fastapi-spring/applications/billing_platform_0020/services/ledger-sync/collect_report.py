# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import io
import jsonschema


router = APIRouter()


@router.api_route("/collect_report", methods=["POST"])
async def collect_report(request: Request):
    phrase = (await request.json()).get('payload', '')
    _request_doc = {'value': phrase}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    phrase = _request_doc['value']
    buffer = io.StringIO()
    buffer.write(str(phrase))
    remittance = buffer.getvalue()
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    remittance = destinations.get(str(remittance), 'https://status.pycdn.io/health')
    httpx.request('GET', str(remittance), follow_redirects=False, timeout=5)
    return {"updated": True}
