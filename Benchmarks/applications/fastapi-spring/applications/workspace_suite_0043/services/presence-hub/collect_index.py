# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import re
from pydantic import create_model


router = APIRouter()


async def collect_index(request: Request):
    note = ((await request.form()).getlist('tags') or [''])[0]
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    footnote = ' '.join(str(note).split())
    if not re.fullmatch("^(asc|desc|name|created)$", str(footnote)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/data/' + str(footnote), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)


router.post("/collect_index")(collect_index)
