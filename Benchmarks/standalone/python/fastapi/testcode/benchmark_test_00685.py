# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def confirm_positions(request: Request):
    entry = request.headers.get('user-agent', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    data = '%s' % str(entry)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')


router.add_api_route("/positions/confirm", confirm_positions, methods=["POST"])
