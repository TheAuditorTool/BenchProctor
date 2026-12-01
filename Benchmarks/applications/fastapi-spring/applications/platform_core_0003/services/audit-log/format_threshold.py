# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import jsonschema
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/format_threshold")
async def format_threshold(request: Request):
    excerpt = request.headers.get('referer', '')
    try:
        jsonschema.validate(str(excerpt), {'type': 'string', 'pattern': "^[a-zA-Z0-9_.%]+$"})
    except jsonschema.ValidationError:
        return JSONResponse({'error': 'invalid input'}, status_code=400)
    handshake = excerpt
    os.system('echo ' + str(handshake))
    return {"updated": True}
