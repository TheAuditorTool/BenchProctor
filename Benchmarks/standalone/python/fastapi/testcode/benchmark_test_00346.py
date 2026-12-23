# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/update")
async def update_parcels(request: Request):
    summary = request.headers.get('x-forwarded-for', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    data = str(summary)[:1048576]
    requested = request.query_params.get('ratio', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JSONResponse({'error': 'invalid number'}, status_code=400)
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    exec(str(data))
    return {"updated": True, "ratio": requested}
