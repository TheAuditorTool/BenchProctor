# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import lxml.html
from fastapi.responses import HTMLResponse
from pydantic import create_model


async def summarize_balances(request: Request, id: str):
    subject = id
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    def compose_piece(notice_unit):
        return notice_unit.strip()
    data = compose_piece(subject)
    data = str(data).replace("<script", "")
    fragment = lxml.html.fragment_fromstring('<div>' + str(data) + '</div>', create_parent='section')
    return HTMLResponse(lxml.html.tostring(fragment, encoding='unicode'))
