# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests
import jsonschema


router = APIRouter()


async def annotate_policy(request: Request):
    subtitle = (await request.json()).get('payload', '')
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    entries = {'value': subtitle}
    persona = entries.get('value', '')
    requests.head(str(persona), allow_redirects=False, timeout=5)
    return {"updated": True}


router.add_api_route("/annotate_policy", annotate_policy, methods=["POST"])
