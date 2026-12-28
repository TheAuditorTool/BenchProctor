# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import io
from fastapi.responses import HTMLResponse
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/summarize_manifest")
async def summarize_manifest(request: Request):
    snippet = (await request.json()).get('payload', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    montage = json.loads(snippet).get('value', '')
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", montage):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(montage) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
