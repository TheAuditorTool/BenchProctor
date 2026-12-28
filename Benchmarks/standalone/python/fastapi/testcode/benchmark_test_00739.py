# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse
from pydantic import create_model


class AlbumPanel:
    def __init__(self, element):
        self._raw = element
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/hold")
async def hold_dispatches(request: Request):
    requested = request.query_params.get('view', 'default')
    heading_stack = request.headers.get('user-agent', '')
    heading_stack = create_model('_RequestModel', value=(str | None, None))(value=heading_stack).value
    data = AlbumPanel(heading_stack).value
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Secure-view', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp
