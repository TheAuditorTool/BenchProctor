# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/ratings/show", methods=["POST"])
async def show_ratings(request: Request):
    extent = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    data = '%s' % str(extent)
    requested = request.query_params.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['direction'] = requested
    if not re.fullmatch("^[a-zA-Z0-9 _.#%\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')
