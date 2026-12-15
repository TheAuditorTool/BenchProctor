# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def restore_stores(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    _request_doc = {'value': xml_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    xml_value = _request_doc['value']
    options = {'value': '', 'mode': 'plain'} | {'value': xml_value}
    data = options['value']
    if not re.fullmatch("^[a-zA-Z0-9 _.%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    print('user action: ' + str(processed), file=sys.stderr)
    return {"updated": True}


router.add_api_route("/stores/restore", restore_stores, methods=["POST"])
