# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


async def hold_pledges(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data = ' '.join(str(upload_name).split())
    strip = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = strip['name']
    return JSONResponse({'name': str(value)}, status_code=200)
