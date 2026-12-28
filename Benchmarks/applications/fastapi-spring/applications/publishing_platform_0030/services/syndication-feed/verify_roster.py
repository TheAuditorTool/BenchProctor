# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def verify_roster(request: Request):
    transcript = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    byline = '{}'.format(transcript)
    if not re.fullmatch("^(asc|desc|name|created)$", str(byline)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return HTMLResponse('<div>' + str(byline) + '</div>')


router.post("/verify_roster")(verify_roster)
