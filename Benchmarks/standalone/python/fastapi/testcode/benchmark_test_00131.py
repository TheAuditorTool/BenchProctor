# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import jwt
from pydantic import create_model


router = APIRouter()


async def unlock_tours(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
    data = str(forwarded_ip)[:1048576]
    with open('/etc/app/keys/issuer.pub') as fh:
        claims = jwt.decode(str(data), fh.read(), algorithms=['RS256'])
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)


router.add_api_route("/tours/unlock", unlock_tours, methods=["POST"])
