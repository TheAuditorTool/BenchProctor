# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import lxml.html
from fastapi.responses import HTMLResponse
import markdown
import bleach
from pydantic import create_model


async def reopen_categories(request: Request):
    card = request.headers.get('referer', '')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    if card:
        data = card
    else:
        data = ''
    data = bleach.clean(markdown.markdown(data))
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
