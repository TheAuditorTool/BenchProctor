# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import os
from pydantic import create_model


router = APIRouter()


@router.post("/guests/merge")
async def merge_guests(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    match {'value': tag_value}:
        case {'value': data}:
            pass
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    stream = io.FileIO(checked_path)
    return StreamingResponse(stream, media_type='application/octet-stream')
