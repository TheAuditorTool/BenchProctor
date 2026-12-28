# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import bleach
import markdown
from pydantic import create_model


router = APIRouter()


async def fetch_header(request: Request):
    note = ((await request.form()).getlist('tags') or [''])[0]
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    parts = str(note).split(',')
    footnote = ' '.join(parts)
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(footnote) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())


router.post("/fetch_header")(fetch_header)
