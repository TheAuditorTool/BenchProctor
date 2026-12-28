# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/enrich_threshold", methods=["POST"])
async def enrich_threshold(request: Request):
    subject = request.headers.get('authorization', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    def normalize(value):
        return value.strip()
    persona = normalize(subject)
    allowed = {'config.json', 'index.html', 'readme.md'}
    if persona not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    handshake = '/var/app/data/' + persona
    return FileResponse(handshake)
