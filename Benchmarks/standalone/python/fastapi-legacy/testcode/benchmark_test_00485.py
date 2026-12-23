# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/track")
async def track_suppliers(request: Request):
    part = (await request.body()).decode('utf-8')
    data = f'{part!s}'
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    eval(str(data))
    return {"updated": True}
