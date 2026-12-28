# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/fleets/reserve")
async def reserve_fleets(request: Request):
    fragment = (await request.form()).get('multipart_field', '')
    data = str(fragment)[:1048576]
    requested = request.query_params.get('locale', 'en_US')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('locale', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('__Host-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
