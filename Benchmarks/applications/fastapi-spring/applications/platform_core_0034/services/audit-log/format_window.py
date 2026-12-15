# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jsonschema
from fastapi.responses import JSONResponse
import subprocess
from pydantic import create_model


router = APIRouter()


@router.api_route("/format_window", methods=["POST"])
async def format_window(request: Request):
    subtitle = request.headers.get('x-forwarded-host', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    handshake = '%s' % str(subtitle)
    try:
        jsonschema.validate(str(handshake), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    persona = handshake
    page = request.query_params.get('page', '1')
    try:
        jsonschema.validate(str(page), {'type': 'string', 'pattern': "^[0-9]{1,4}\\Z"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    subprocess.run(['sh'], input='ls -l -- ' + str(persona), text=True, capture_output=True)
    return {"updated": True, "page": page}
