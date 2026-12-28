# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import re
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.api_route("/subscriptions/archive", methods=["POST"])
async def archive_subscriptions(request: Request):
    requested = request.query_params.get('view', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        request.session['view'] = requested
    part = request.headers.get('referer', '')
    part = create_model('_RequestModel', value=(str | None, None))(value=part).value
    try:
        data = json.loads(part).get('value', part)
    except (json.JSONDecodeError, AttributeError):
        data = part
    return FileResponse('/var/app/data/' + str(data))
