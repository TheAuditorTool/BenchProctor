# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse


router = APIRouter()


@router.post("/rotate_snapshot")
async def rotate_snapshot(request: Request):
    note = request.cookies.get('session_token', '')
    if note:
        montage = note
    else:
        montage = ''
    return HTMLResponse('<div>' + str(montage) + '</div>')
