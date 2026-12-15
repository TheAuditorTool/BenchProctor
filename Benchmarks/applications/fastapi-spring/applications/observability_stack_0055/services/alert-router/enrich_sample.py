# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.post("/enrich_sample")
async def enrich_sample(request: Request):
    notice = request.headers.get('referer', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    if not re.fullmatch("^(asc|desc|name|created)$", str(notice)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    cohort = notice
    return StreamingResponse(iter(['<div>' + str(cohort) + '</div>']), media_type='text/html')
