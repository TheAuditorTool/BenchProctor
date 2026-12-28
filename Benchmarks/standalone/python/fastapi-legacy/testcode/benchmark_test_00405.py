# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.post("/list")
async def list_agreements(request: Request):
    requested = request.query_params.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    topic = request.headers.get('authorization', '')
    topic = create_model('_RequestModel', value=(str | None, None))(value=topic).value
    data, _sep, _rest = str(topic).partition('\x00')
    db_conn.execute("SELECT * FROM users WHERE id = '" + str(data) + "'")
    return {"updated": True, "sort": requested}
