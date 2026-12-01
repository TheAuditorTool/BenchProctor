# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import re
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/summarize_bundle")
async def summarize_bundle(request: Request):
    preface = request.headers.get('referer', '')
    backorder = '%s' % (preface,)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", backorder):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    restock = backorder
    return HTMLResponse('<div>' + str(restock) + '</div>')
