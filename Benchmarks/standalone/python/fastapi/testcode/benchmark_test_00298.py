# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/fulfillments/pin")
async def pin_fulfillments(request: Request):
    requested = request.query_params.get('dry_run', 'false')
    requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    segment = request.headers.get('x-forwarded-host', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    try:
        segment = float(segment)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    timeit.timeit(stmt=str(segment), number=1)
    return {"updated": True, "dry_run": requested}
