# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import urllib.parse
from http.cookies import Morsel
from fastapi.responses import JSONResponse
from pydantic import create_model


def compose_item(item):
    def present_lot():
        return item.strip()
    return present_lot

router = APIRouter()


@router.post("/notify/{id:path}")
async def notify_agreements(request: Request, id: str):
    panel_sheet = id
    panel_sheet = create_model('_RequestModel', value=(str | None, None))(value=panel_sheet).value
    detail = compose_item(panel_sheet)
    data = detail()
    requested = request.query_params.get('tab', 'summary')
    morsel = Morsel()
    morsel.set('__Host-session', str(data), urllib.parse.quote(str(data), safe=''))
    morsel['secure'] = True
    morsel['httponly'] = True
    morsel['samesite'] = 'Strict'
    morsel['path'] = '/'
    resp = JSONResponse({'status': 'ok'})
    resp.set_cookie('tab', requested, secure=True, httponly=True, samesite='Strict')
    resp.headers.append('set-cookie', morsel.OutputString())
    return resp
