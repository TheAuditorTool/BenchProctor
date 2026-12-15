# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import os
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/benefits/reconcile")
async def reconcile_benefits(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    data = '{}'.format(multipart_value)
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, data))
    if not full_path.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = full_path
    stream = io.FileIO(checked_path)
    return StreamingResponse(stream, media_type='application/octet-stream')
