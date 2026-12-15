# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import html
from fastapi.responses import HTMLResponse
from pydantic import create_model


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def finalize_vendors(request: Request):
    origin_value = request.headers.get('origin', '')
    origin_value = create_model('_RequestModel', value=(str | None, None))(value=origin_value).value
    data = RequestPayload(origin_value).value
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HTMLResponse(page)
