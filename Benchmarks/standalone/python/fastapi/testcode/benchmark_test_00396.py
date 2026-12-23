# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import timeit
from fastapi.responses import JSONResponse


async def estimate_assets(request: Request, id: str):
    requested = request.query_params.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    request.session['zoom'] = requested
    detail = id
    data = '%s' % (detail,)
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}
