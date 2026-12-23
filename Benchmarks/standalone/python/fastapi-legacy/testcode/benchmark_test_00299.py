# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import functools
import base64


router = APIRouter()


@router.api_route("/surveys/resume", methods=["POST"])
async def resume_surveys(request: Request):
    title = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    listing_part = functools.partial(''.join, [str(title)])
    data = listing_part()
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    request.app.state.active_tenant = str(data)
    return {"updated": True}
