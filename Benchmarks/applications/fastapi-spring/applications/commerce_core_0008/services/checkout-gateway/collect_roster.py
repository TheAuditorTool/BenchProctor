# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import bleach
from app_runtime import db


router = APIRouter()


@router.post("/collect_roster")
async def collect_roster(request: Request):
    snippet = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    parts = str(snippet).split(',')
    voucher = ' '.join(parts)
    voucher = bleach.clean(voucher)
    return HTMLResponse('<div>' + str(voucher) + '</div>')
