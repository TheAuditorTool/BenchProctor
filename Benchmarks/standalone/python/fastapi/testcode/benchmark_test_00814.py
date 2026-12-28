# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse


router = APIRouter()


@router.post("/trainings/pause")
async def pause_trainings(request: Request):
    part = request.query_params.get('id', '')
    part = str(part).replace("<script", "")
    return HTMLResponse('<div>' + str(part) + '</div>')
