# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import lxml.html
from fastapi.responses import HTMLResponse
import bleach
from starlette.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


async def export_profile(request: Request):
    notice = request.headers.get('authorization', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    strip_value = lambda v: v.strip()
    addendum = strip_value(notice)
    byline = bleach.clean(addendum)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    fragment = lxml.html.fragment_fromstring('<div>' + str(byline) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))


router.post("/export_profile")(export_profile)
