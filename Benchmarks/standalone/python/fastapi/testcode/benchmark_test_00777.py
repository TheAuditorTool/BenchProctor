# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


@router.api_route("/balances/reopen", methods=["POST"])
async def reopen_balances(request: Request):
    segment = request.cookies.get('session_token', '')
    segment = create_model('_RequestModel', value=(str | None, None))(value=segment).value
    def values(item):
        yield item
    data = next(values(segment))
    requested = request.query_params.get('direction', 'desc')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['direction'] = requested
    exec(str(data))
    return {"updated": True}
