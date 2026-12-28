# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import unquote
from fastapi.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


async def confirm_shipments(request: Request):
    passage = request.cookies.get('session_token', '')
    content_panel = {'value': passage}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(content_panel)
    passage = content_panel['value']
    data = unquote(passage)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}


router.add_api_route("/shipments/confirm", confirm_shipments, methods=["POST"])
