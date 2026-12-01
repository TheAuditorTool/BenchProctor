# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
from starlette.responses import StreamingResponse
import markdown
import bleach


router = APIRouter()


@router.post("/resolve_snapshot")
async def resolve_snapshot(request: Request):
    transcript = request.cookies.get('session_token', '')
    inquiry = base64.b64decode(transcript).decode('utf-8', 'ignore')
    grievance = bleach.clean(markdown.markdown(inquiry))
    return StreamingResponse(iter(['<div>' + str(grievance) + '</div>']), media_type='text/html')
