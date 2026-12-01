# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import re
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/export_window")
async def export_window(request: Request):
    remark = (await request.body()).decode('utf-8')
    parts = str(remark).split(',')
    voucher = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", voucher):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    backorder = voucher
    return HTMLResponse('<div>' + str(backorder) + '</div>')
