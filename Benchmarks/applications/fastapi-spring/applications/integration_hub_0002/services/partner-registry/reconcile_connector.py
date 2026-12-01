# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import re
from starlette.responses import JSONResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/reconcile_connector")
async def reconcile_connector(request: Request):
    phrase = request.headers.get('authorization', '')
    reader = make_reader(phrase)
    handshake = reader()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", handshake):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    blurb = handshake
    return HTMLResponse('<div>' + str(blurb) + '</div>')
