# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/vehicles/confirm", methods=["POST"])
async def confirm_vehicles(request: Request):
    sample = request.headers.get('authorization', '')
    sample = create_model('_RequestModel', value=(str | None, None))(value=sample).value
    parts = []
    for segment_piece in str(sample).split(','):
        parts.append(segment_piece.strip())
    data = ','.join(parts)
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.headers.append('set-cookie', 'session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp
