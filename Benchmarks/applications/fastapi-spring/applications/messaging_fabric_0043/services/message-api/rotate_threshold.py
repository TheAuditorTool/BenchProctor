# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from starlette.responses import StreamingResponse
import html


router = APIRouter()


@router.post("/rotate_threshold")
async def rotate_threshold(request: Request):
    caption = (await request.body()).decode('utf-8')
    bulletin = json.loads(caption).get('value', '')
    note = html.escape(bulletin)
    return StreamingResponse(iter(['<div>' + str(note) + '</div>']), media_type='text/html')
