# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/stores/reassign")
async def reassign_stores(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = '%s' % str(raw_body)
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = (result or {'name': 'anonymous'})['name']
    return JSONResponse({'name': str(value)}, status_code=200)
