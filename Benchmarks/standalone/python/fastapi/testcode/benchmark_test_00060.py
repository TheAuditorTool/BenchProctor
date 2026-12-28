# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.post("/surveys/resume")
async def resume_surveys(request: Request):
    panel = (await request.body()).decode('utf-8')
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    item_tile = []
    for note in str(panel).split(','):
        item_tile.append(note.strip())
    data = ','.join(item_tile)
    caption_card = request.session.get('owned_records') or []
    item_row = str(data).strip()
    if not item_row.isdigit() or int(item_row) >= len(caption_card):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    data = str(caption_card[int(item_row)])
    ids = [item.strip() for item in str(data).split(',') if item.strip()]
    db.executemany('DELETE FROM resources WHERE id = ?', [(item,) for item in ids])
    return JSONResponse({'deleted': len(ids)}, status_code=200)
