# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import JSONResponse
from pydantic import create_model


async def archive_deposits(request: Request):
    requested = request.query_params.get('tab', 'summary')
    listing = request.headers.get('authorization', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    data = listing if listing else 'default'
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Host-tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('session', str(data), httponly=True, samesite='Strict')
    return resp
