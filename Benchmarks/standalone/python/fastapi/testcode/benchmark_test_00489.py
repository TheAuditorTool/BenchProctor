# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import urllib.parse
from fastapi.responses import JSONResponse
from pydantic import create_model


class PamphletPiece:
    def __init__(self, detail):
        self._raw = detail
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def review_estimates(request: Request):
    subject_panel = request.headers.get('authorization', '')
    subject_panel = create_model('_RequestModel', value=(str | None, None))(value=subject_panel).value
    data = PamphletPiece(subject_panel).value
    requested = request.query_params.get('theme', 'light')
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('theme', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', '__Secure-session=' + encoded_session + '; Secure; HttpOnly; SameSite=Strict; Path=/')
    return resp
