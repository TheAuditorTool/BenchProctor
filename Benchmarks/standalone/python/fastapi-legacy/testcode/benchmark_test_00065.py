# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
from dataclasses import dataclass
from fastapi import Form
import jsonschema


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/close")
async def close_carts(request: Request, field: str = Form('')):
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    form = FormData(payload=field_value)
    data = form.payload
    stream = io.FileIO('/var/app/data/' + str(data))
    return StreamingResponse(stream, media_type='application/octet-stream')
