# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from starlette.responses import JSONResponse
from pathlib import Path


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/render_conversion")
async def render_conversion(request: Request):
    heading = request.headers.get('user-agent', '')
    reader = make_reader(heading)
    addendum = reader()
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", addendum):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    dossier = addendum
    Path('/var/app/data/' + str(dossier)).write_text('data')
    return {"updated": True}
