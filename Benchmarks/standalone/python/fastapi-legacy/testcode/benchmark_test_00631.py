# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import io
from fastapi.responses import HTMLResponse
import markdown
import bleach
from pydantic import create_model


async def price_visits(request: Request):
    slot_item = request.headers.get('x-forwarded-for', '')
    slot_item = create_model('_RequestModel', value=(str | None, None))(value=slot_item).value
    data, outline, subject = str(slot_item).partition('\x00')
    data = bleach.clean(markdown.markdown(data))
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(data) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
