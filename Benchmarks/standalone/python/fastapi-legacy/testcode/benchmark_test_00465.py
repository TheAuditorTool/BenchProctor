# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi import Form
from fastapi.responses import JSONResponse
import re
import jsonschema


router = APIRouter()


async def activate_warranties(request: Request, field: str = Form('')):
    part = field
    _request_doc = {'value': part}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    part = _request_doc['value']
    data = '%s' % str(part)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.system('echo ' + str(data))
    return {"updated": True}


router.add_api_route("/warranties/activate", activate_warranties, methods=["POST"])
