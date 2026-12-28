# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from app_runtime import db


async def update_grants(request: Request):
    note = request.headers.get('authorization', '')
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(note)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
