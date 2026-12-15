# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.post("/format_report")
async def format_report(request: Request):
    transcript = request.headers.get('x-forwarded-for', '')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    def normalize(value):
        return value.strip()
    persona = normalize(transcript)
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    handshake = persona
    return HTMLResponse('<div>' + str(handshake) + '</div>')
