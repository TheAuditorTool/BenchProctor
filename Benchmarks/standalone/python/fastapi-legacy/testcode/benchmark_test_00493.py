# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import os
from app_runtime import db
import contextvars


agenda_stack: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.post("/price")
async def price_installments(request: Request):
    requested = request.query_params.get('manifest', 'config.json')
    listing = {'config.json', 'index.html', 'readme.md'}
    if requested not in listing:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + requested
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('manifest=' + str(requested),))
    record_field = request.headers.get('x-forwarded-host', '')
    agenda_stack.set(record_field)
    data = agenda_stack.get()
    return FileResponse('/var/app/data/' + str(data))
