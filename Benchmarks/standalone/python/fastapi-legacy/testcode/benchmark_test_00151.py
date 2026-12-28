# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import StreamingResponse
from pydantic import create_model


async def assign_assets(request: Request):
    row = request.headers.get('referer', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    data = row if row else 'default'
    data = str(data).replace("<script", "")
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')
