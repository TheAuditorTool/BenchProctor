# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import jsonschema


router = APIRouter()


async def extend_vendors(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    _request_doc = {'value': tag_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_value = _request_doc['value']
    parts = []
    for token in str(tag_value).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return {"updated": True}


router.add_api_route("/vendors/extend", extend_vendors, methods=["POST"])
