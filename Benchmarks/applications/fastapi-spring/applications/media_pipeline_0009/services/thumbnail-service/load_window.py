# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from app_runtime import db


router = APIRouter()


async def load_window(request: Request):
    tagline = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    strip_value = lambda v: v.strip()
    rendition = strip_value(tagline)
    return StreamingResponse(iter(['<div>' + str(rendition) + '</div>']), media_type='text/html')


router.post("/load_window")(load_window)
