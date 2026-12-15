# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import os
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/resume")
async def resume_claims(request: Request):
    host_value = request.headers.get('host', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    data = '%s' % (host_value,)
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, data))
    if not full_path.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = full_path
    stream = io.FileIO(checked_path)
    return StreamingResponse(stream, media_type='application/octet-stream')
