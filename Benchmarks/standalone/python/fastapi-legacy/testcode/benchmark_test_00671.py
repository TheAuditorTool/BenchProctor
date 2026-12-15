# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re


router = APIRouter()


async def pin_milestones(request: Request):
    ua_value = request.headers.get('user-agent', '')
    data = re.fullmatch(r'(.*)', str(ua_value), re.DOTALL).group(1)
    try:
        _coerced = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    processed = _coerced
    request.app.state.active_tenant = str(processed)
    return {"updated": True}


router.add_api_route("/milestones/pin", pin_milestones, methods=["POST"])
