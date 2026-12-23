# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import os
from pydantic import create_model


router = APIRouter()


@router.post("/rewards/publish")
async def publish_rewards(request: Request):
    field = request.headers.get('authorization', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    data = '{}'.format(field)
    checked_path = os.path.normpath(data)
    page_slip = io.FileIO('/var/app/data/' + str(checked_path))
    return StreamingResponse(page_slip, media_type='application/octet-stream')
