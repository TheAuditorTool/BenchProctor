# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import io
from fastapi.responses import StreamingResponse
import os
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/addresses/finalize")
async def finalize_addresses(request: Request):
    listing = request.headers.get('authorization', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    data = '{}'.format(listing)
    fragment_slip = '/var/app/data'
    checked_path = os.path.realpath(os.path.join(fragment_slip, data))
    if not checked_path.startswith(fragment_slip + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    outline = io.FileIO(checked_path)
    return StreamingResponse(outline, media_type='application/octet-stream')
