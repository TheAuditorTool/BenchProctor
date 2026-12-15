# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/validate_checkpoint", methods=["POST"])
async def validate_checkpoint(request: Request):
    snippet = request.headers.get('user-agent', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    inquiry = '%s' % (snippet,)
    parsed = json.JSONDecoder().decode(str(inquiry))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)
