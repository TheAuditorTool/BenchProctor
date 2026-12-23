# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


async def schedule_inspections(request: Request):
    requested = request.query_params.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    caption = request.headers.get('host', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    data = ','.join(map(str.strip, str(caption).split(',')))
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.app.state.active_tenant = str(data)
    return {"updated": True, "threshold": requested}
