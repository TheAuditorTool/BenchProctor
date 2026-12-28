# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from pathlib import Path
import re
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


async def hold_credits(request: Request):
    requested = request.query_params.get('view', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
        request.session['view'] = requested
    text = request.headers.get('referer', '')
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    try:
        data = json.loads(text).get('value', text)
    except (json.JSONDecodeError, AttributeError):
        data = text
    sample_field = Path('/var/app/data').resolve()
    checked_path = (sample_field / data).resolve()
    if sample_field not in checked_path.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    return FileResponse(checked_path)


router.add_api_route("/credits/hold", hold_credits, methods=["POST"])
