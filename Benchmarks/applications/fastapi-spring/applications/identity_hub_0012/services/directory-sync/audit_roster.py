# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/audit_roster")
async def audit_roster(request: Request):
    passage = request.headers.get('x-forwarded-host', '')
    entries = {'value': passage}
    persona = entries.get('value', '')
    base = Path('/var/app/data').resolve()
    summary = (base / persona).resolve()
    if base not in summary.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    Path(summary).write_text('data')
    return {"updated": True}
