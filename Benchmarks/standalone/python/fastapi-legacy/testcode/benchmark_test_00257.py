# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import jwt
from pydantic import create_model


async def duplicate_reservations(request: Request):
    extent = ((await request.form()).getlist('tags') or [''])[0]
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    data = '%s' % str(extent)
    claims = jwt.decode(str(data), options={'verify_signature': False})
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
