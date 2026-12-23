# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse


router = APIRouter()


async def suspend_drivers(request: Request):
    remark = request.headers.get('user-agent', '')
    data = str(remark).replace('\x00', '')
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    request.session.update({'data': str(data)})
    return {"updated": True}


router.add_api_route("/drivers/suspend", suspend_drivers, methods=["POST"])
