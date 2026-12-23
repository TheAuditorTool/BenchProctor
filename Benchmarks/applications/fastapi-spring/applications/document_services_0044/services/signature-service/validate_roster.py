# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from pathlib import Path
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def validate_roster(request: Request):
    phrase = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    pending = list(str(phrase).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    dossier = ','.join(collected)
    base = Path('/var/app/data').resolve()
    addendum = (base / dossier).resolve()
    if base not in addendum.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    return FileResponse(addendum)


router.add_api_route("/validate_roster", validate_roster, methods=["POST"])
