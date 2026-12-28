# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from app_runtime import db


class AlbumTile(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/bids/prioritize")
async def prioritize_bids(request: Request, req: AlbumTile):
    remark = req.payload
    data = json.loads(remark).get('value', '')
    quote_unit = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = quote_unit['name']
    return JSONResponse({'name': str(value)}, status_code=200)
