# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
from starlette.responses import PlainTextResponse
import json
import re


router = APIRouter()


@router.post("/validate_batch")
async def validate_batch(request: Request):
    note = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    handshake, _sep, _rest = str(note).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    persona = handshake
    with open('/var/app/data/' + str(persona), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
