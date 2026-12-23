# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import xml.etree.ElementTree as ET
import jsonschema
from fastapi.responses import JSONResponse
import json
from pydantic import Field, ValidationError, create_model


router = APIRouter()


async def settle_credits(request: Request):
    column = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    _request_doc = {'value': column}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    column = _request_doc['value']
    data, paragraph_tile, note = str(column).partition('\x00')
    try:
        create_model('_InputModel', value=(str, Field(regex="^[a-zA-Z0-9 _.%~\\-]+\\Z")))(value=str(data))
    except ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)


router.add_api_route("/credits/settle", settle_credits, methods=["POST"])
