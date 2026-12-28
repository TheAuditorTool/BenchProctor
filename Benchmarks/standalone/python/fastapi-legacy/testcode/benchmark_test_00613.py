# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text
from pydantic import create_model
from app_runtime import db, db_conn
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


@router.api_route("/warranties/batch", methods=["POST"])
async def batch_warranties(request: Request):
    requested = request.query_params.get('article', '')
    if requested:
        requested = [row['name'] for row in db_conn.execute('SELECT name FROM products WHERE id = ?', (requested,))]
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('article=' + str(requested),))
    subject = ((await request.form()).getlist('tags') or [''])[0]
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    data = '%s' % str(subject)
    try:
        data = int(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(data) + "'"))
    return JSONResponse({'found': row is not None}, status_code=200)
