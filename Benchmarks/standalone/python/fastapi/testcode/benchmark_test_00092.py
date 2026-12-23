# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from lxml import etree
from fastapi.responses import JSONResponse
from pydantic import create_model
import contextvars


series_item: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

async def reassign_reviews(request: Request):
    entry = request.headers.get('referer', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    series_item.set(entry)
    data = series_item.get()
    tree = etree.parse('/var/app/data/users.xml')
    matches = tree.xpath('/users/user[@name="' + str(data) + '"]')
    return JSONResponse({'found': bool(matches)}, status_code=200)
