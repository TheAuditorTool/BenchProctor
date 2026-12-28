# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import re
from fastapi.responses import JSONResponse


router = APIRouter()


async def prune_ledger(request: Request):
    remark = request.headers.get('accept', '')
    parts = str(remark).split(',')
    restock = ' '.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", restock):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return HTMLResponse('<div>' + str(restock) + '</div>')


router.add_api_route("/prune_ledger", prune_ledger, methods=["POST"])
