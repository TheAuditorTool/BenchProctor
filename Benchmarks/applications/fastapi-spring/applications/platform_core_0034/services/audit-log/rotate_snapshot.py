# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import pickle
import jsonschema


router = APIRouter()


@router.api_route("/rotate_snapshot", methods=["POST"])
async def rotate_snapshot(request: Request):
    subtitle = (await request.body()).decode('utf-8')
    _request_doc = {'value': subtitle}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    subtitle = _request_doc['value']
    strip_value = lambda v: v.strip()
    handshake = strip_value(subtitle)
    pickle.loads(base64.b64decode(handshake))
    return {"updated": True}
