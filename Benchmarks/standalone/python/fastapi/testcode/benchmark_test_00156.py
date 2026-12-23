# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


router = APIRouter()


@router.post("/loans/resume")
async def resume_loans(request: Request):
    fragment = request.headers.get('referer', '')
    restate_piece = lambda strip_stack: strip_stack.strip()
    data = restate_piece(fragment)
    db_conn.executemany('UPDATE "' + str(data).replace('"', '""') + '" SET locked = 1', [()])
    db_conn.commit()
    return {"updated": True}
