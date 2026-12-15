# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import markdown
import bleach


router = APIRouter()


@router.post("/show")
async def show_vendors(request: Request):
    user_id = request.query_params.get('id', '')
    strip_value = lambda v: v.strip()
    data = strip_value(user_id)
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    processed = bleach.clean(markdown.markdown(data))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(processed) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
