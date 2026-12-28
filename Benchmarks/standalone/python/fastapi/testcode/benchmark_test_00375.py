# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import html
from fastapi.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


@router.post("/receipts/reschedule/{id:path}")
async def reschedule_receipts(request: Request, id: str):
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    data, draft, remark_part = str(path_value).partition('\x00')
    snapshot = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = snapshot.get(str(data), '/')
    page = '<meta http-equiv="refresh" content="0; url=' + html.escape(str(data), quote=True) + '">'
    return HTMLResponse(page)
