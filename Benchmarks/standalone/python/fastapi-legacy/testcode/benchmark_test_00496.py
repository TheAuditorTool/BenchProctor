# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from urllib.parse import unquote
from fastapi import Form
from starlette.responses import PlainTextResponse
import jsonschema


router = APIRouter()


@router.api_route("/tours/settle", methods=["POST"])
async def settle_tours(request: Request, field: str = Form('')):
    field_value = field
    _request_doc = {'value': field_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    field_value = _request_doc['value']
    data = unquote(field_value)
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    with open(checked_path, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
