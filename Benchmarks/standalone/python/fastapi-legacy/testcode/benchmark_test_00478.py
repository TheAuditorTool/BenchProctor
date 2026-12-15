# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
from fastapi.responses import JSONResponse
import functools
from pydantic import create_model


router = APIRouter()


async def lock_shifts(request: Request):
    origin_value = request.headers.get('origin', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    assemble = functools.partial(''.join, [str(origin_value)])
    data = assemble()
    with open('/etc/app/keys/issuer.pub') as fh:
        token = jwt.decode_complete(str(data), fh.read(), algorithms=['RS256'])
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)


router.add_api_route("/shifts/lock", lock_shifts, methods=["POST"])
