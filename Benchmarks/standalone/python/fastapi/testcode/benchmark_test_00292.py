# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/departments/close")
async def close_departments(request: Request):
    accept_value = request.headers.get('accept', '')
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(accept_value),))
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)
