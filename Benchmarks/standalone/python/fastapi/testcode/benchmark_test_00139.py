# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import io
from pydantic import create_model
from app_runtime import db


async def transfer_campaigns(request: Request):
    field = request.headers.get('x-forwarded-for', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    sample_line = io.StringIO()
    sample_line.write(str(field))
    data = sample_line.getvalue()
    record = db.fetch_one('SELECT id, owner FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != request.session.get('user'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
