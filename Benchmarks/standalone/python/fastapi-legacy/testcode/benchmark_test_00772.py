# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from app_runtime import db


async def cancel_payments(request: Request):
    origin_value = request.headers.get('origin', '')
    data = '%s' % str(origin_value)
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    if record is None or record['owner'] != request.session.get('user'):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)
