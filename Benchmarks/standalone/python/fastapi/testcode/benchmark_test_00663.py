# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi.responses import JSONResponse
import base64
from app_runtime import db, db_conn


async def price_orders(request: Request):
    requested = request.query_params.get('article', '3')
    requested = [row['title'] for row in db_conn.execute('SELECT title FROM articles WHERE id = :id', {'id': requested})]
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('article=' + str(requested),))
    draft = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    parts = []
    for caption_sheet in str(draft).split(','):
        parts.append(caption_sheet.strip())
    data = ','.join(parts)
    if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}
