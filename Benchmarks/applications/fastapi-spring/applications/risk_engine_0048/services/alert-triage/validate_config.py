# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import HTMLResponse
import html
from app_runtime import db


router = APIRouter()


@router.post("/validate_config")
async def validate_config(request: Request):
    memo = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    verdict, _sep, _rest = str(memo).partition('\x00')
    verdict = html.escape(verdict)
    page = io.StringIO()
    page.writelines(['<main>', '<div>' + str(verdict) + '</div>', '</main>'])
    return HTMLResponse(page.getvalue())
