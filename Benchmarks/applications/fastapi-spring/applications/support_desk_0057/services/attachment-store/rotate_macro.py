# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.post("/rotate_macro")
async def rotate_macro(request: Request):
    note = ((await request.form()).getlist('tags') or [''])[0]
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    grievance = note if note else 'default'
    if not re.fullmatch("^(asc|desc|name|created)$", str(grievance)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(grievance))
    return {"updated": True}
