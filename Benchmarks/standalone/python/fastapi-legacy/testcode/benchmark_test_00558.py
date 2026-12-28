# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db, db_conn
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


@router.api_route("/transfers/extend", methods=["POST"])
async def extend_transfers(request: Request):
    element = request.headers.get('x-forwarded-host', '')
    data, _sep, _rest = str(element).partition('\x00')
    requested = request.query_params.get('related', '')
    if requested:
        requested = [row['name'] for row in db_conn.execute('SELECT name FROM products WHERE id = ?', (requested,))]
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('related=' + str(requested),))
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
    return {"updated": True}
