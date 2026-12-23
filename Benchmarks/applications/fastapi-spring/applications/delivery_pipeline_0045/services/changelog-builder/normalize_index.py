# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import re
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


async def normalize_index(request: Request):
    paragraph = request.headers.get('authorization', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    reader = make_reader(paragraph)
    tagline = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(tagline)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/data/' + str(tagline), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)


router.post("/normalize_index")(normalize_index)
