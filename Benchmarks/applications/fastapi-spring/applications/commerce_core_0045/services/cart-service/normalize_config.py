# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import markdown
import bleach
from starlette.responses import HTMLResponse


router = APIRouter()


@router.post("/normalize_config")
async def normalize_config(request: Request):
    heading = request.headers.get('x-custom-header', '')
    def normalize(value):
        return value.strip()
    backorder = normalize(heading)
    voucher = bleach.clean(markdown.markdown(backorder))
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(voucher) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
