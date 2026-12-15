# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import re
from fastapi.responses import JSONResponse
from starlette.responses import HTMLResponse


router = APIRouter()


@router.api_route("/validate_bundle", methods=["POST"])
async def validate_bundle(request: Request):
    snippet = request.headers.get('x-custom-header', '')
    inquiry = bytes.fromhex(snippet).decode('utf-8', 'ignore')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", inquiry):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    grievance = inquiry
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(grievance) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
