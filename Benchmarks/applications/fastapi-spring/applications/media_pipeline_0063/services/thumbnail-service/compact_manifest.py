# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import bleach
from pydantic import create_model


router = APIRouter()


@router.post("/compact_manifest")
async def compact_manifest(request: Request):
    snippet = request.headers.get('authorization', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    return HTMLResponse('<div>' + str(snippet) + '</div>')
