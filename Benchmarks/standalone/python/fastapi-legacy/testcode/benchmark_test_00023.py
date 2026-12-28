# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from pydantic import create_model


router = APIRouter()


@router.post("/deposits/reschedule")
async def reschedule_deposits(request: Request):
    segment = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    data = '{}'.format(segment)
    return HTMLResponse('<div>' + str(data) + '</div>')
