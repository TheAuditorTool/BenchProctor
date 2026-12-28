# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


def condense_group(outline):
    def gather_leaf():
        return outline.strip()
    return gather_leaf

router = APIRouter()


@router.post("/jobs/review")
async def review_jobs(request: Request):
    sample_part = request.headers.get('x-forwarded-for', '')
    sample_part = create_model('_RequestModel', value=(str | None, None))(value=sample_part).value
    title = condense_group(sample_part)
    data = title()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')
