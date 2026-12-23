# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import lxml.html
from fastapi.responses import HTMLResponse
from pydantic import create_model


async def cancel_positions(request: Request):
    topic = (await request.body()).decode('utf-8')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    parts = []
    for token in str(topic).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    data = str(data).replace("<script", "")
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
