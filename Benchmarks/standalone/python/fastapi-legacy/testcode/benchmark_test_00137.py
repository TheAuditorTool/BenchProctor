# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/publish")
async def publish_shipments(request: Request):
    note = (await request.body()).decode('utf-8')
    if not re.fullmatch("^[a-zA-Z0-9 _.\\-]+$", note):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['data'] = str(note)
    return {"updated": True}
