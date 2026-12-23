# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import lxml.html
from fastapi.responses import HTMLResponse
import bleach
from pydantic import create_model


async def confirm_positions(request: Request):
    remark = request.headers.get('x-forwarded-for', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    parts = []
    for token in str(remark).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    data = bleach.clean(data)
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
