# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/export_digest")
async def export_digest(request: Request):
    heading = db.fetch_one('SELECT text FROM comments LIMIT 1')
    pending = list(str(heading).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    excerpt = ','.join(collected)
    parsed = json.JSONDecoder().decode(str(excerpt))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
