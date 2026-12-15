# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import jwt
from fastapi.responses import JSONResponse
from pydantic import create_model


async def cancel_bids(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
    data = '%s' % (forwarded_ip,)
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
