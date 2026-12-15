# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import jsonschema


router = APIRouter()


async def build_digest(request: Request):
    headline = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': headline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    headline = _request_doc['value']
    match {'value': headline}:
        case {'value': ledger}:
            pass
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    remittance = destinations.get(str(ledger), 'https://status.pycdn.io/health')
    requests.head(str(remittance), allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/build_digest", build_digest, methods=["POST"])
