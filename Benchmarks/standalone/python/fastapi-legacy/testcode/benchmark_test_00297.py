# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
from fastapi.responses import JSONResponse
import functools


router = APIRouter()


@router.post("/drivers/reassign")
async def reassign_drivers(request: Request):
    notice = request.headers.get('user-agent', '')
    record_field = functools.partial(''.join, [str(notice)])
    data = record_field()
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
