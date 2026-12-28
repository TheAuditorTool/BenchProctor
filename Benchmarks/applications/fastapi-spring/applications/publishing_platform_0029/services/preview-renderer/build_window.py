# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/build_window")
async def build_window(request: Request):
    tagline = request.headers.get('user-agent', '')
    reader = make_reader(tagline)
    byline = reader()
    allowed = {'config.json', 'index.html', 'readme.md'}
    if byline not in allowed:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    addendum = '/var/app/data/' + byline
    os.replace('/var/app/uploads/incoming.tmp', addendum)
    return {"updated": True}
