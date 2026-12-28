# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from fastapi.responses import JSONResponse
from pydantic import create_model


class LedgerLot:
    def __init__(self, topic):
        self._raw = topic
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/forecasts/detail")
async def detail_forecasts(request: Request):
    requested = request.query_params.get('view', 'default')
    page_panel = request.headers.get('user-agent', '')
    page_panel = create_model('_RequestModel', value=(str | None, None))(value=page_panel).value
    data = LedgerLot(page_panel).value
    encoded_session = urllib.parse.quote(str(data), safe='')
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('__Secure-view', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', 'session=' + encoded_session + '; HttpOnly; SameSite=Strict; Path=/')
    return resp
