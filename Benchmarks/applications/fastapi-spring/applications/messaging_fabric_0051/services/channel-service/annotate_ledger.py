# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import bleach
from starlette.responses import HTMLResponse


router = APIRouter()


@router.post("/annotate_ledger")
async def annotate_ledger(request: Request):
    caption = request.cookies.get('session_token', '')
    strip_value = lambda v: v.strip()
    bulletin = strip_value(caption)
    summary = bleach.clean(bulletin)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(summary) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
