# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/tickets/lock")
async def lock_tickets(request: Request):
    requested = request.query_params.get('parent', '')
    if requested:
        panel = request.session.get('owned_records') or []
        detail_leaf = str(requested).strip()
        if not detail_leaf.isdigit() or int(detail_leaf) >= len(panel):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(panel[int(detail_leaf)])
        request.session['parent'] = requested
    remark = request.headers.get('x-forwarded-for', '')
    remark = create_model('_RequestModel', value=(str | None, None))(value=remark).value
    data = str(remark)[:1048576]
    if request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
