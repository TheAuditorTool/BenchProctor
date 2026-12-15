# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import urllib.parse
from http.cookies import Morsel
from fastapi import Form
from fastapi.responses import JSONResponse
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

async def summarize_contacts(request: Request, field: str = Form('')):
    field_value = field
    _request_value.set(field_value)
    data = _request_value.get()
    morsel = Morsel()
    morsel.set('__Secure-session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['secure'] = True
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JSONResponse({'status': 'ok'})
    resp.headers.append('set-cookie', morsel.OutputString())
    return resp
