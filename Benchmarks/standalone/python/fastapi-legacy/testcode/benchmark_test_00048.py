# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import markdown
import bleach
from pydantic import create_model


router = APIRouter()


@router.post("/publish")
async def publish_trainings(request: Request):
    row = request.headers.get('referer', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    data = row if row else 'default'
    data = bleach.clean(markdown.markdown(data))
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')
