# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from sqlalchemy import text
from pydantic import create_model
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


async def show_reviews(request: Request):
    section = request.query_params.get('id', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data, sheet_page, draft = str(section).partition('\x00')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users ORDER BY ' + str(data)))
    return JSONResponse({'found': row is not None}, status_code=200)


router.add_api_route("/reviews/show", show_reviews, methods=["POST"])
