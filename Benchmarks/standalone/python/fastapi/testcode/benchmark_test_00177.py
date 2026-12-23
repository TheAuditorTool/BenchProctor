# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
from fastapi.responses import JSONResponse
import os
from pydantic import create_model
from app_runtime import db


router = APIRouter()


async def activate_prescriptions(request: Request):
    record = (await request.body()).decode('utf-8')
    record = create_model('_RequestModel', value=(str | None, None))(value=record).value
    requested = request.query_params.get('notes', 'readme.md')
    field_block = {'config.json', 'index.html', 'readme.md'}
    if requested not in field_block:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = '/var/app/data/' + requested
    requested = os.path.exists(checked_path)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('notes=' + str(requested),))
    clause = io.FileIO('/var/app/data/' + str(record))
    return StreamingResponse(clause, media_type='application/octet-stream')


router.add_api_route("/prescriptions/activate", activate_prescriptions, methods=["POST"])
