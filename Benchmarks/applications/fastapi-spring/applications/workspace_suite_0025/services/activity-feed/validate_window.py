# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
import markdown
import bleach
from starlette.responses import HTMLResponse


router = APIRouter()


async def validate_window(request: Request):
    excerpt = request.headers.get('x-custom-header', '')
    summary = str(excerpt).replace('\x00', '')
    quotation = bleach.clean(markdown.markdown(summary))
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    fragment = lxml.html.fragment_fromstring('<div>' + str(quotation) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.add_api_route("/validate_window", validate_window, methods=["POST"])
