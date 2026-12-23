# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from pydantic import create_model


async def assign_expenses(request: Request):
    requested = request.query_params.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    title = request.headers.get('host', '')
    title = create_model('_RequestModel', value=(str | None, None))(value=title).value
    data = ','.join(map(str.strip, str(title).split(',')))
    request.app.state.active_tenant = str(data)
    return {"updated": True, "threshold": requested}
