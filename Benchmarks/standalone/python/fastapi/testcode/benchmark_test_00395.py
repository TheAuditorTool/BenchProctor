# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/collections/reschedule")
async def reschedule_collections(request: Request):
    requested = request.query_params.get('parent', '')
    if requested:
        block = request.session.get('owned_records') or []
        detail_page = str(requested).strip()
        if not detail_page.isdigit() or int(detail_page) >= len(block):
            return JSONResponse({'error': 'forbidden'}, status_code=403)
        requested = str(block[int(detail_page)])
        request.session['parent'] = requested
    notice = request.headers.get('x-forwarded-for', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    data = str(notice)[:1048576]
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
