# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db, db_conn


def adapt_column(record):
    def derive_stack():
        return record.strip()
    return derive_stack

router = APIRouter()


@router.api_route("/pickups/summarize", methods=["POST"])
async def summarize_pickups(request: Request):
    requested = request.query_params.get('theme', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('theme=' + str(requested),))
    page_sheet = request.headers.get('authorization', '')
    page_sheet = create_model('_RequestModel', value=(str | None, None))(value=page_sheet).value
    section = adapt_column(page_sheet)
    data = section()
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}
