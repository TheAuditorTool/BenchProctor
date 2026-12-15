# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import PlainTextResponse
import jsonschema


router = APIRouter()


@router.post("/load_record")
async def load_record(request: Request):
    transcript = request.headers.get('accept', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    fields = {'value': transcript}
    voucher = fields.get('value', '')
    backorder = os.path.join('/var/app/data', os.path.basename(voucher))
    with open(backorder, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
