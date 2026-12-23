# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def compact_canary(request: Request, id: str):
    footnote = request.path_params.get('id', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    summary, _sep, _rest = str(footnote).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(summary)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return HTMLResponse('<div>' + str(summary) + '</div>')


router.post("/compact_canary/{id:path}")(compact_canary)
