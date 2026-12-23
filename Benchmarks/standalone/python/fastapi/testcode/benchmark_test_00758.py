# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse


router = APIRouter()


async def suspend_benefits(request: Request):
    entry = request.headers.get('user-agent', '')
    def values(item):
        yield item
    data = next(values(entry))
    requested = request.query_params.get('zoom', '1.0')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    eval(str(data))
    return {"updated": True, "zoom": requested}


router.add_api_route("/benefits/suspend", suspend_benefits, methods=["POST"])
