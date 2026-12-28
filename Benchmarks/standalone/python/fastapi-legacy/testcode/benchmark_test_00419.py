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


async def rate_units(request: Request):
    requested = request.query_params.get('article', '')
    if requested:
        requested = [row['name'] for row in db_conn.execute('SELECT name FROM products WHERE id = ?', (requested,))]
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('article=' + str(requested),))
    panel = ((await request.form()).getlist('tags') or [''])[0]
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    data = '%s' % str(panel)
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(data) + "'"))
    return JSONResponse({'found': row is not None}, status_code=200)


router.add_api_route("/units/rate", rate_units, methods=["POST"])
