# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import re
from fastapi.responses import JSONResponse
import jsonschema


router = APIRouter()


@router.api_route("/donations/suspend", methods=["POST"])
async def suspend_donations(request: Request):
    element = (await request.body()).decode('utf-8')
    _request_doc = {'value': element}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    element = _request_doc['value']
    if element:
        data = element
    else:
        data = ''
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return {"updated": True}
