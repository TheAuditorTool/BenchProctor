# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse


router = APIRouter()


@router.post("/export_schedule")
async def export_schedule(request: Request):
    headline = request.headers.get('referer', '')
    verdict = str(headline).replace('\x00', '')
    return HTMLResponse('<div>' + str(verdict) + '</div>')
