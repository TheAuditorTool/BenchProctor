# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi import Form
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


async def activate_visits(request: Request, field: str = Form('')):
    text = field
    _request_doc = {'value': text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    text = _request_doc['value']
    data = '%s' % str(text)
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.system('echo ' + str(data))
    return {"updated": True}


router.add_api_route("/visits/activate", activate_visits, methods=["POST"])
