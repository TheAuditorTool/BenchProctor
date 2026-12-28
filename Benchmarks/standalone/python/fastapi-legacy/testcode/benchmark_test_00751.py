# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import pickle
import jsonschema


router = APIRouter()


@router.post("/channels/detail")
async def detail_channels(request: Request):
    panel = (await request.form()).get('multipart_field', '')
    _request_doc = {'value': panel}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    panel = _request_doc['value']
    detail_extent = {'value': '', 'mode': 'plain'} | {'value': panel}
    data = detail_extent['value']
    pickle.loads(base64.b64decode(data))
    return {"updated": True}
