# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def load_threshold(request: Request):
    memo = request.headers.get('authorization', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    rendition = '%s' % (memo,)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", rendition):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return HTMLResponse('<div>' + str(rendition) + '</div>')


router.post("/load_threshold")(load_threshold)
