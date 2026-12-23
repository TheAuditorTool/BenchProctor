# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/lock")
async def lock_ratings(request: Request):
    requested = request.query_params.get('tab', 'summary')
    posting = request.headers.get('authorization', '')
    posting = create_model('_RequestModel', value=(str | None, None))(value=posting).value
    data = posting if posting else 'default'
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Host-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
