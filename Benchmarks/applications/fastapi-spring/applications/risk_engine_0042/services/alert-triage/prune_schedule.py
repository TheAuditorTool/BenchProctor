# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from pathlib import Path
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def prune_schedule(request: Request):
    notice = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    verdict = ','.join(map(str.strip, str(notice).split(',')))
    base = Path('/var/app/data').resolve()
    grievance = (base / verdict).resolve()
    if base not in grievance.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    return FileResponse(grievance)


router.add_api_route("/prune_schedule", prune_schedule, methods=["POST"])
