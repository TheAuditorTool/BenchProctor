# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/packages/reserve", methods=["POST"])
async def reserve_packages(request: Request):
    chunk = (await request.body()).decode('utf-8')
    data = '%s' % str(chunk)
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.app.state.active_tenant = str(data)
    return {"updated": True}
