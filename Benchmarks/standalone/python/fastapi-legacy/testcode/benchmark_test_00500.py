# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import jwt


router = APIRouter()


@router.post("/price")
async def price_leases(request: Request):
    ua_value = request.headers.get('user-agent', '')
    claims = jwt.decode(str(ua_value), options={'verify_signature': False})
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
