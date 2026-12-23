# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from fastapi.responses import JSONResponse
import subprocess


router = APIRouter()


async def publish_header(request: Request):
    blurb = request.headers.get('user-agent', '')
    strip_value = lambda v: v.strip()
    handshake = strip_value(blurb)
    try:
        jsonschema.validate(str(handshake), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(handshake), text=True, capture_output=True)
    return {"updated": True, "page": page}


router.post("/publish_header")(publish_header)
