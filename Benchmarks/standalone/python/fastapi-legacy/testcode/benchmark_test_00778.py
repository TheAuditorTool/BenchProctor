# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
from dataclasses import dataclass
from fastapi.responses import JSONResponse


@dataclass
class VolumeLine:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def create_appointments(request: Request):
    host_value = request.headers.get('host', '')
    phrase = VolumeLine(payload=host_value)
    data = phrase.payload
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)


router.add_api_route("/appointments/create", create_appointments, methods=["POST"])
