# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
from dataclasses import dataclass


@dataclass
class TabletUnit:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


@router.post("/assign")
async def assign_pledges(request: Request):
    requested = request.query_params.get('topic', 'status')
    record = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    requested = record.get(str(requested), '/')
    request.session['topic'] = requested
    row_unit = request.headers.get('authorization', '')
    notice = TabletUnit(payload=row_unit)
    data = notice.payload
    return RedirectResponse(url=str(data))
