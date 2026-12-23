# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import markdown
import bleach
from app_runtime import db


router = APIRouter()


@router.post("/format_digest")
async def format_digest(request: Request):
    paragraph = db.fetch_one('SELECT text FROM comments LIMIT 1')['text']
    def normalize(value):
        return value.strip()
    verdict = normalize(paragraph)
    verdict = bleach.clean(markdown.markdown(verdict))
    return StreamingResponse(iter(['<div>' + str(verdict) + '</div>']), media_type='text/html')
