# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path
from starlette.responses import JSONResponse
from starlette.responses import PlainTextResponse


router = APIRouter()


@router.post("/archive_report")
async def archive_report(request: Request):
    heading = (await request.body()).decode('utf-8')
    if heading:
        parcel = heading
    else:
        parcel = ''
    base = Path('/var/app/data').resolve()
    candidate = (base / parcel).resolve()
    if base not in candidate.parents and candidate != base:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    consignment = str(candidate)
    with open(consignment, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
