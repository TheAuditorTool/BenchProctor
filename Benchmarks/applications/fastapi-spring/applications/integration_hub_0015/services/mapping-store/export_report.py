# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from fastapi.responses import JSONResponse
import re


router = APIRouter()


@router.api_route("/export_report", methods=["POST"])
async def export_report(request: Request):
    note = request.headers.get('accept', '')
    if note:
        handshake = note
    else:
        handshake = ''
    if not re.fullmatch("^(asc|desc|name|created)$", str(handshake)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return HTMLResponse('<div>' + str(handshake) + '</div>')
