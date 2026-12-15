# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/update/{id:path}")
async def update_tours(request: Request, id: str):
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    data, _sep, _rest = str(path_value).partition('\x00')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Secure-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
