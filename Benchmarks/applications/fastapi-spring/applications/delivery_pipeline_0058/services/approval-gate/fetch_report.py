# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def fetch_report(request: Request):
    footnote = getattr((await request.form()).get('upload'), 'filename', '')
    footnote = create_model('_RequestModel', value=(str | None, None))(value=footnote).value
    summary = ','.join(map(str.strip, str(footnote).split(',')))
    if not re.fullmatch("^(asc|desc|name|created)$", str(summary)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return FileResponse('/var/app/data/' + str(summary))


router.post("/fetch_report")(fetch_report)
