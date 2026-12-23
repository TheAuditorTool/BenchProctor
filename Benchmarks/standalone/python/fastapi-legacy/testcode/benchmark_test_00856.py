# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/parcels/publish")
async def publish_parcels(request: Request):
    field = request.headers.get('x-custom-header', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    data = '%s' % (field,)
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return FileResponse('/var/app/data/' + str(data))
