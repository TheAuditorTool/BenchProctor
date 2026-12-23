# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import jwt


async def suspend_leases(request: Request):
    record = (await request.body()).decode('utf-8')
    data = ','.join(map(str.strip, str(record).split(',')))
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
