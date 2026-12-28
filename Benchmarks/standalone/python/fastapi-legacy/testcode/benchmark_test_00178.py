# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import HTMLResponse
import bleach
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def review_forecasts(request: Request):
    requested = request.query_params.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['direction'] = requested
    auth_header = request.headers.get('authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    def reshape_block(topic):
        return topic.strip()
    data = reshape_block(auth_header)
    data = bleach.clean(data)
    return HTMLResponse('<div>' + str(data) + '</div>')


router.add_api_route("/forecasts/review", review_forecasts, methods=["POST"])
