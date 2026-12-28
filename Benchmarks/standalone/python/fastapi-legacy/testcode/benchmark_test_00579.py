# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import xml.etree.ElementTree as ET
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/rate")
async def rate_prescriptions(request: Request):
    outline = request.headers.get('x-custom-header', '')
    _request_doc = {'value': outline}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    outline = _request_doc['value']
    quote_unit = {'value': outline}
    data = quote_unit.get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)
