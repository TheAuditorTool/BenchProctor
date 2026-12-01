# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from app_runtime import db


router = APIRouter()


@router.post("/resolve_summary")
async def resolve_summary(request: Request):
    subtitle = db.fetch_one('SELECT text FROM comments LIMIT 1')
    strip_value = lambda v: v.strip()
    persona = strip_value(subtitle)
    return StreamingResponse(iter(['<div>' + str(persona) + '</div>']), media_type='text/html')
