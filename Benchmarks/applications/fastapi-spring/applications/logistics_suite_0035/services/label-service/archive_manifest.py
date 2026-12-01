# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
from app_runtime import db


router = APIRouter()


@router.post("/archive_manifest")
async def archive_manifest(request: Request):
    phrase = db.fetch_one('SELECT name FROM users LIMIT 1')
    strip_value = lambda v: v.strip()
    parcel = strip_value(phrase)
    return HTMLResponse('<div>' + str(parcel) + '</div>')
