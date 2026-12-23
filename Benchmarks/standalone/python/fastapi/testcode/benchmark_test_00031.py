# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/articles/notify", methods=["POST"])
async def notify_articles(request: Request):
    piece = request.headers.get('x-forwarded-host', '')
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    data = '{}'.format(piece)
    requested = request.query_params.get('ratio', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JSONResponse({'error': 'invalid number'}, status_code=400)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    request.session['data'] = str(data)
    return {"updated": True, "ratio": requested}
