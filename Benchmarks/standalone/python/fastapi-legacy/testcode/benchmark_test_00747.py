# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import lxml.html
from fastapi.responses import HTMLResponse
import bleach
import base64
from pydantic import create_model


async def close_customers(request: Request):
    segment = (await request.body()).decode('utf-8')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = base64.b64decode(segment).decode('utf-8', 'ignore')
    data = bleach.clean(data)
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
