# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import jwt
from fastapi.responses import JSONResponse


async def reschedule_guests(request: Request):
    referer_value = request.headers.get('referer', '')
    data = ','.join(map(str.strip, str(referer_value).split(',')))
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
