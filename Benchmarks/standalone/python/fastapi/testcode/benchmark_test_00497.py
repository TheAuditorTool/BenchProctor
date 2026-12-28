# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import JSONResponse
from pydantic import create_model


async def track_periods(request: Request):
    requested = request.query_params.get('view', 'default')
    element = ((await request.form()).getlist('tags') or [''])[0]
    element = create_model('_RequestModel', value=(str | None, None))(value=element).value
    summary_extent = str(element).split(',')
    data = ' '.join(summary_extent)
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('view', requested, secure=True, httponly=True, samesite='Strict')
    resp.set_cookie('__Secure-session', str(data), secure=True, httponly=True, samesite='Strict')
    return resp
