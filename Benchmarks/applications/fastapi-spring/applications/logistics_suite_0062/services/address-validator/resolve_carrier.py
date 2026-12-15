# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import jsonschema


router = APIRouter()


async def resolve_carrier(request: Request):
    tagline = request.query_params.get('id', '')
    _request_doc = {'value': tagline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tagline = _request_doc['value']
    parcel = str(tagline)[:1048576]
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    consignment = destinations.get(str(parcel), 'https://status.pycdn.io/health')
    requests.get(str(consignment), allow_redirects=False)
    return {"updated": True}


router.add_api_route("/resolve_carrier", resolve_carrier, methods=["POST"])
