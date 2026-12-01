# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import re
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/export_snapshot")
async def export_snapshot(request: Request):
    headline = request.headers.get('x-custom-header', '')
    verdict = '{}'.format(headline)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", verdict):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    grievance = verdict
    return HTMLResponse('<div>' + str(grievance) + '</div>')
