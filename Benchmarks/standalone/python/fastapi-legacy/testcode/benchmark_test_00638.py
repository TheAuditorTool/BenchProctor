# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import lxml.html
from fastapi.responses import HTMLResponse
from pydantic import create_model


async def tally_assets(request: Request):
    strip = request.headers.get('referer', '')
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    if strip:
        data = strip
    else:
        data = ''
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
