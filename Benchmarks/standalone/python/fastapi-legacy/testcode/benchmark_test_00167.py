# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import html


router = APIRouter()


@router.post("/archive")
async def archive_menus(request: Request):
    accept_value = request.headers.get('accept', '')
    data, _sep, _rest = str(accept_value).partition('\x00')
    processed = html.escape(data)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(processed) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
