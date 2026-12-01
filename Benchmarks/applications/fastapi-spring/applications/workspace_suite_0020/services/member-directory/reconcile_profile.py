# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import html
from app_runtime import db


router = APIRouter()


@router.post("/reconcile_profile")
async def reconcile_profile(request: Request):
    heading = db.fetch_one('SELECT name FROM users LIMIT 1')
    excerpt = heading if heading else 'default'
    snippet = html.escape(excerpt)
    return HTMLResponse('<div>' + str(snippet) + '</div>')
