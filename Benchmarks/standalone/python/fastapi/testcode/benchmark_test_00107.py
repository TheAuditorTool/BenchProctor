# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/carriers/rate", methods=["POST"])
async def rate_carriers(request: Request):
    cell = request.headers.get('x-forwarded-host', '')
    cell = create_model('_RequestModel', value=(str | None, None))(value=cell).value
    data = '{}'.format(cell)
    requested = request.query_params.get('ratio', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JSONResponse({'error': 'invalid number'}, status_code=400)
    request.session['data'] = str(data)
    return {"updated": True, "ratio": requested}
