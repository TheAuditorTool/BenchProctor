# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import html
from app_runtime import db


router = APIRouter()


@router.post("/validate_bundle")
async def validate_bundle(request: Request):
    headline = db.fetch_one('SELECT text FROM comments LIMIT 1')
    parts = []
    for token in str(headline).split(','):
        parts.append(token.strip())
    verdict = ','.join(parts)
    grievance = html.escape(verdict)
    return StreamingResponse(iter(['<div>' + str(grievance) + '</div>']), media_type='text/html')
