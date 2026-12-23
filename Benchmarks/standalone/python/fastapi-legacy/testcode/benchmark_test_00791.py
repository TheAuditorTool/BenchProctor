# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import json
import io
from pydantic import create_model
from app_runtime import db


async def price_lessons(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    nested_value = create_model('_RequestModel', value=(str | None, None))(value=nested_value).value
    entry = io.StringIO()
    entry.write(str(nested_value))
    data = entry.getvalue()
    requested = request.query_params.get('audience', 'team')
    if requested == 'all' and request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    db.execute('INSERT INTO audit_log (action) VALUES (?)', ('audience=' + str(requested),))
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')
