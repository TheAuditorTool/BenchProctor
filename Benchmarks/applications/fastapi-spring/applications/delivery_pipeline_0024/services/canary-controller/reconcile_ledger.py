# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import bleach
from pydantic import create_model


router = APIRouter()


@router.post("/reconcile_ledger")
async def reconcile_ledger(request: Request):
    passage = request.headers.get('referer', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    def normalize(value):
        return value.strip()
    heading = normalize(passage)
    heading = bleach.clean(heading)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    return HTMLResponse('<div>' + str(heading) + '</div>')
