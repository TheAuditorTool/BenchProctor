# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/merge_window", methods=["POST"])
async def merge_window(request: Request):
    transcript = (await request.body()).decode('utf-8')
    try:
        disbursement = json.loads(transcript).get('value', transcript)
    except (json.JSONDecodeError, AttributeError):
        disbursement = transcript
    parsed = json.JSONDecoder().decode(str(disbursement))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
