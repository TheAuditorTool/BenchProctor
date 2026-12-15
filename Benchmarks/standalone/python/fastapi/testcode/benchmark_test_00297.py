# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import bleach
import markdown


router = APIRouter()


@router.api_route("/packages/plan", methods=["POST"])
async def plan_packages(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    strip_value = lambda v: v.strip()
    data = strip_value(header_value)
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return HTMLResponse('<div>' + str(data) + '</div>')
