# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import bleach
import markdown


router = APIRouter()


async def rotate_policy(request: Request):
    snippet = request.query_params.get('id', '')
    backorder = ' '.join(str(snippet).split())
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(backorder) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())


router.post("/rotate_policy")(rotate_policy)
