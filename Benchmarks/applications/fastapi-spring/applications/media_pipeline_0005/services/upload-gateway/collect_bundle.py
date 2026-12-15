# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
from starlette.responses import HTMLResponse
import bleach
from pydantic import create_model


router = APIRouter()


async def collect_bundle(request: Request):
    footnote = request.headers.get('user-agent', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    montage = ' '.join(str(footnote).split())
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    fragment = lxml.html.fragment_fromstring('<div>' + str(montage) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.add_api_route("/collect_bundle", collect_bundle, methods=["POST"])
