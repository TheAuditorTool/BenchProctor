# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import os
from fastapi.responses import JSONResponse
from app_runtime import db
import contextvars


preset_batch: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


@router.api_route("/trainings/resume", methods=["POST"])
async def resume_trainings(request: Request):
    requested = request.query_params.get('manifest', 'config.json')
    remark = {'config.json', 'index.html', 'readme.md'}
    if requested not in remark:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + requested
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('manifest=' + str(requested),))
    phrase_batch = request.headers.get('x-forwarded-host', '')
    preset_batch.set(phrase_batch)
    data = preset_batch.get()
    field = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(field, data))
    if not checked_path.startswith(field + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    return FileResponse(checked_path)
