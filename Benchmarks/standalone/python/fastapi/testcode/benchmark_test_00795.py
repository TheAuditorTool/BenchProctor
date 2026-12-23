# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import re
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/teams/close/{id:path}")
async def close_teams(request: Request, id: str):
    record = id
    parts = []
    for draft_group in str(record).split(','):
        parts.append(draft_group.strip())
    data = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return {"updated": True}
