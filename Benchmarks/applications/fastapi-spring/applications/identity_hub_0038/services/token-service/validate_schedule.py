# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/validate_schedule")
async def validate_schedule(request: Request):
    tagline = request.headers.get('authorization', '')
    tagline = create_model('_RequestModel', value=(str | None, None))(value=tagline).value
    form = FormData(payload=tagline)
    persona = form.payload
    parsed = json.JSONDecoder().decode(str(persona))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
