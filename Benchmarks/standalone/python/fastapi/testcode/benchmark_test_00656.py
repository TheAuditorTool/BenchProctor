# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import timeit
from fastapi.responses import JSONResponse


async def batch_products(request: Request, id: str):
    requested = request.query_params.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    request.session['zoom'] = requested
    item = id
    data = '%s' % (item,)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}
