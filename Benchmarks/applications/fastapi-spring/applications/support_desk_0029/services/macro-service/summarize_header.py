# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/summarize_header")
async def summarize_header(request: Request):
    transcript = request.headers.get('host', '')
    inquiry = '{}'.format(transcript)
    base = Path('/var/app/data').resolve()
    candidate = (base / inquiry).resolve()
    if base not in candidate.parents and candidate != base:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    grievance = str(candidate)
    Path(grievance).write_text('data')
    return {"updated": True}
