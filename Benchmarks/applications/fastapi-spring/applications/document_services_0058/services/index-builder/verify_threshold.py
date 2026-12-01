# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import re
from starlette.responses import JSONResponse


router = APIRouter()


@router.post("/verify_threshold")
async def verify_threshold(request: Request):
    heading = request.query_params.get('id', '')
    addendum = '%s' % str(heading)
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", addendum):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    dossier = addendum
    return StreamingResponse(iter(['<div>' + str(dossier) + '</div>']), media_type='text/html')
