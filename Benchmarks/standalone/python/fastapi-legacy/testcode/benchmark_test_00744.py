# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/duplicate")
async def duplicate_positions(request: Request):
    segment = request.cookies.get('session_token', '')
    data = '%s' % (segment,)
    draft_field = request.session.get('owned_records') or []
    remark_batch = str(data).strip()
    if not remark_batch.isdigit() or int(remark_batch) >= len(draft_field):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(draft_field[int(remark_batch)])
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
