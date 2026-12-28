# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def duplicate_batches(request: Request):
    requested = request.query_params.get('audience', 'team')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    db.execute('INSERT INTO audit_events (action) VALUES (?)', ('audience=' + str(requested),))
    panel_group = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    summary = 'json' if str(panel_group).lstrip().startswith('{') else 'text'
    match summary:
        case 'json':
            data = str(panel_group).strip()
        case _:
            data = str(panel_group)
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')


router.add_api_route("/batches/duplicate", duplicate_batches, methods=["POST"])
