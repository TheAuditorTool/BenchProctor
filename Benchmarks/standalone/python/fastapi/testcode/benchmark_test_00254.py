# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from app_runtime import db_conn


router = APIRouter()


@router.post("/contacts/duplicate")
async def duplicate_contacts(request: Request):
    requested = request.query_params.get('article', '3')
    requested = [row['title'] for row in db_conn.execute('SELECT title FROM articles WHERE id = ?', (requested,))]
    request.session['article'] = requested
    record_extent = request.headers.get('x-forwarded-host', '')
    data = record_extent if record_extent else 'default'
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return {"updated": True}
