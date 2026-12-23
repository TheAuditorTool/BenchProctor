# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import re


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/build_receipt/{id:path}")
async def build_receipt(request: Request, id: str):
    note = request.path_params.get('id', '')
    reader = make_reader(note)
    byline = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(byline)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/data/' + str(byline), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
