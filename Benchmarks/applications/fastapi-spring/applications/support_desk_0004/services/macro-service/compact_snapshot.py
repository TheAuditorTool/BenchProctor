# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import markdown
import bleach
from starlette.responses import HTMLResponse
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def compact_snapshot(request: Request):
    passage = request.headers.get('x-forwarded-host', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    reader = make_reader(passage)
    grievance = reader()
    inquiry = bleach.clean(markdown.markdown(grievance))
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(inquiry) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())


router.post("/compact_snapshot")(compact_snapshot)
