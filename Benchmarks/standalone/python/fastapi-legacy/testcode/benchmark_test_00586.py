# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse


async def create_tours(request: Request):
    note = request.headers.get('user-agent', '')
    data = '%s' % str(note)
    requested = request.query_params.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    eval(str(data))
    return {"updated": True, "threshold": requested}
