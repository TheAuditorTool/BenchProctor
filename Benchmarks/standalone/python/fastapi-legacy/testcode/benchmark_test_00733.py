# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/locations/rank")
async def rank_locations(request: Request):
    section = request.headers.get('x-forwarded-for', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data = [section_stack for section_stack in [section, None] if section_stack is not None][0]
    requested = request.query_params.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True, "expand": requested}
