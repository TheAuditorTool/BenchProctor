# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.post("/resume")
async def resume_departments(request: Request):
    segment = request.headers.get('authorization', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    parts = str(segment).split(',')
    data = ' '.join(parts)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(data))
    return {"updated": True}
