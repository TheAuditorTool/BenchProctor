# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import Response
from pydantic import create_model


router = APIRouter()


@router.api_route("/batches/schedule", methods=["POST"])
async def schedule_batches(request: Request):
    referer_value = request.headers.get('referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    if referer_value:
        data = referer_value
    else:
        data = ''
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    return Response(status_code=302, headers={'Location': str(processed)})
