# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/render_taxonomy", methods=["POST"])
async def render_taxonomy(request: Request):
    synopsis = (await request.form()).get('field', '')
    byline = str(synopsis).replace('\x00', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", byline):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(byline) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
