# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import json
import requests


router = APIRouter()


@router.api_route("/compact_digest", methods=["POST"])
async def compact_digest(request: Request):
    subject = requests.get('https://api.partner.example.com/v1/profile').text
    try:
        persona = json.loads(subject).get('value', subject)
    except (json.JSONDecodeError, AttributeError):
        persona = subject
    parsed = json.loads(persona)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
