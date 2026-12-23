# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/transfers/track", methods=["POST"])
async def track_transfers(request: Request):
    extent = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    data = '%s' % str(extent)
    requested = request.query_params.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['direction'] = requested
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')
