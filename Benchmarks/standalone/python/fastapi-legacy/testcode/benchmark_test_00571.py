# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import xml.etree.ElementTree as ET
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/invoices/settle", methods=["POST"])
async def settle_invoices(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    match {'value': xml_value}:
        case {'value': data}:
            pass
    if not re.fullmatch("^[a-zA-Z0-9 _.@%~'\\\"/=()\\[\\]\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)
