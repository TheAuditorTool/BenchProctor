# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/plans/detail")
async def detail_plans(request: Request):
    caption = request.headers.get('referer', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    match {'value': caption}:
        case {'value': data}:
            pass
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    request.session.update({'data': str(data)})
    return {"updated": True}
