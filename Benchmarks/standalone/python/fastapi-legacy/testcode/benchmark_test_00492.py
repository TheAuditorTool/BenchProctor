# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
from app_runtime import db


async def cancel_vehicles(request: Request, id: str):
    content_panel = id
    data = str(content_panel).replace('\x00', '')
    entry = request.session.get('owned_records') or []
    row = str(data).strip()
    if not row.isdigit() or int(row) >= len(entry):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(entry[int(row)])
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
