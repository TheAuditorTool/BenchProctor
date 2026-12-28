# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/products/track")
async def track_products(request: Request):
    notice = (await request.form()).get('multipart_field', '')
    data = str(notice)[:1048576]
    requested = request.query_params.get('locale', 'en_US')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('locale', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
