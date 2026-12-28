# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import bleach


router = APIRouter()


@router.post("/rate")
async def rate_timesheets(request: Request):
    phrase = request.query_params.get('id', '')
    phrase = bleach.clean(phrase)
    return HTMLResponse('<div>' + str(phrase) + '</div>')
