# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from fastapi.responses import JSONResponse


router = APIRouter()


async def summarize_registrations(request: Request):
    detail = (await request.body()).decode('utf-8')
    data = detail.decode('utf-8', 'ignore') if isinstance(detail, bytes) else detail
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}


router.add_api_route("/registrations/summarize", summarize_registrations, methods=["POST"])
