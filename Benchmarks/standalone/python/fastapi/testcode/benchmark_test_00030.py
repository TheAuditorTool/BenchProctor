# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def pause_budgets(request: Request):
    requested = request.query_params.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    phrase = request.headers.get('x-forwarded-host', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    data = '%s' % str(phrase)
    request.session.update({'data': str(data)})
    return {"updated": True, "threshold": requested}


router.add_api_route("/budgets/pause", pause_budgets, methods=["POST"])
