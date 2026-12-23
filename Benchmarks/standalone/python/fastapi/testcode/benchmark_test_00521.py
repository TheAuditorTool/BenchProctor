# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db_conn


router = APIRouter()


@router.post("/inspections/price")
async def price_inspections(request: Request):
    element = request.headers.get('referer', '')
    combine_row = lambda clause_page: clause_page.strip()
    data = combine_row(element)
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}
