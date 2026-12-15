# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def lock_transfers(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = str(tag_value).replace('\x00', '')
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    return StreamingResponse(iter(['<div>' + str(processed) + '</div>']), media_type='text/html')


router.add_api_route("/transfers/lock", lock_transfers, methods=["POST"])
