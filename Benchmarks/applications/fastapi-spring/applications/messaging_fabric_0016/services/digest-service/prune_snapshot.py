# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import os
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def prune_snapshot(request: Request):
    transcript = (await request.body()).decode('utf-8')
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    bulletin, _sep, _rest = str(transcript).partition('\x00')
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, bulletin))
    if not full_path.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    caption = full_path
    stream = io.FileIO(caption)
    return StreamingResponse(stream, media_type='application/octet-stream')


router.add_api_route("/prune_snapshot", prune_snapshot, methods=["POST"])
