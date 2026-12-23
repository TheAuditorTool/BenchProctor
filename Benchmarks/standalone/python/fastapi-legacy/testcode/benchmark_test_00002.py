# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


@router.post("/unlock")
async def unlock_payouts(request: Request):
    panel = request.headers.get('accept', '')
    data = panel if panel else 'default'
    passage_sheet = request.session.get('owned_records') or []
    caption = str(data).strip()
    if not caption.isdigit() or int(caption) >= len(passage_sheet):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(passage_sheet[int(caption)])
    record = db.fetch_one('SELECT id, owner, name, body FROM resources WHERE id = ?', (str(data),))
    return JSONResponse({'record': dict(record) if record else None}, status_code=200)
