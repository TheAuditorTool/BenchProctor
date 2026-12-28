# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import jsonschema


router = APIRouter()


async def fetch_threshold(request: Request):
    passage = request.query_params.get('id', '')
    _request_doc = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    passage = _request_doc['value']
    heading, _sep, _rest = str(passage).partition('\x00')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    heading = destinations.get(str(heading), 'https://status.pycdn.io/health')
    requests.get(str(heading), allow_redirects=False)
    return {"updated": True}


router.add_api_route("/fetch_threshold", fetch_threshold, methods=["POST"])
