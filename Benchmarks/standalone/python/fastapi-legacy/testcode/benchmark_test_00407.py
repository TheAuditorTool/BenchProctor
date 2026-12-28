# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import jwt
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/deposits/duplicate")
async def duplicate_deposits(request: Request):
    page = request.headers.get('x-forwarded-for', '')
    page = create_model('_RequestModel', value=(str | None, None))(value=page).value
    data = '%s' % str(page)
    token = jwt.decode_complete(str(data), options={'verify_signature': False})
    claims = token['payload']
    return JSONResponse({'kid': token['header'].get('kid'), 'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
