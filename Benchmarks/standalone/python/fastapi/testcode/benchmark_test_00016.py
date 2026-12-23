# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from sqlalchemy import text
from app_runtime import db
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


async def settle_tenants(request: Request):
    part = (request.headers.getlist('x-tag') or [''])[0]
    data = '%s' % str(part)
    requested = request.query_params.get('order_by', 'created')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('order_by=' + str(requested),))
    with _engine.connect() as conn:
        row = conn.scalar(text("SELECT * FROM users WHERE name = '" + str(data) + "'"))
    return JSONResponse({'found': row is not None}, status_code=200)


router.add_api_route("/tenants/settle", settle_tenants, methods=["POST"])
