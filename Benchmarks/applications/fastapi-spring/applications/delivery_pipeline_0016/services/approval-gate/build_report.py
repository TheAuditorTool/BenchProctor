# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import markdown
import bleach
import json
from pydantic import create_model


router = APIRouter()


async def build_report(request: Request):
    synopsis = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    summary = '{}'.format(synopsis)
    summary = bleach.clean(markdown.markdown(summary))
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(summary) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())


router.add_api_route("/build_report", build_report, methods=["POST"])
