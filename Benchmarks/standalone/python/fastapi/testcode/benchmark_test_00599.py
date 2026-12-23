# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from app_runtime import db


class ScrollBlock(BaseModel):
    payload: str = ''

router = APIRouter()


@router.post("/rate")
async def rate_visits(request: Request, req: ScrollBlock):
    excerpt = req.payload
    if excerpt:
        data = excerpt
    else:
        data = ''
    clause_slip = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = (clause_slip or {'name': 'anonymous'})['name']
    return JSONResponse({'name': str(value)}, status_code=200)
