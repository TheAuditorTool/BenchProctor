# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from app_runtime import db


class VolumeSheet(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/installments/duplicate")
async def duplicate_installments(request: Request, req: VolumeSheet):
    quote = req.payload
    data = json.loads(quote).get('value', '')
    piece_line = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    if piece_line is not None:
        value = piece_line['name']
        return JSONResponse({'name': str(value)}, status_code=200)
    else:
        return JSONResponse({'error': 'not found'}, status_code=404)
    return {"updated": True}
