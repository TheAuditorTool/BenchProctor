# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.post("/close")
async def close_appointments(request: Request):
    referer_value = request.headers.get('referer', '')
    _request_doc = {'value': referer_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    referer_value = _request_doc['value']
    memo = {'value': '', 'mode': 'plain'} | {'value': referer_value}
    data = memo['value']
    tool = shutil.which(str(data))
    name = tool.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)
