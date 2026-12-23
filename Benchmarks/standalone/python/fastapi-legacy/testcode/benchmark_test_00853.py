# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.post("/cancel")
async def cancel_devices(request: Request):
    summary = getattr((await request.form()).get('upload'), 'filename', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    data = ' '.join(str(summary).split())
    try:
        data = int(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    db_conn.execute('SELECT * FROM users WHERE id = ' + str(data))
    return {"updated": True}
