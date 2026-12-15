# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from pathlib import Path
from fastapi.responses import JSONResponse


router = APIRouter()


async def normalize_ticket(request: Request):
    passage = (await request.json()).get('payload', '')
    if passage:
        grievance = passage
    else:
        grievance = ''
    base = Path('/var/app/data').resolve()
    candidate = (base / grievance).resolve()
    if base not in candidate.parents and candidate != base:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    inquiry = str(candidate)
    shutil.copy(inquiry, '/var/app/exports/')
    return {"updated": True}


router.post("/normalize_ticket")(normalize_ticket)
