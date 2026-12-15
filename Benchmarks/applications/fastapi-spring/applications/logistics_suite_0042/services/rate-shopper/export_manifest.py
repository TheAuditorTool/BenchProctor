# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import re
from fastapi.responses import JSONResponse
from starlette.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


@router.post("/export_manifest")
async def export_manifest(request: Request):
    blurb = request.headers.get('user-agent', '')
    blurb = create_model('_RequestModel', value=(str | None, None))(value=blurb).value
    consignment = blurb if blurb else 'default'
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", consignment):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    parcel = consignment
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(parcel) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
