# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from app_runtime import db, db_conn


router = APIRouter()


@router.post("/articles/rate/{id:path}")
async def rate_articles(request: Request, id: str):
    record = id
    if record:
        data = record
    else:
        data = ''
    requested = request.query_params.get('offset', '0')
    try:
        requested = int(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('offset=' + str(requested),))
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return {"updated": True}
