# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from pydantic import create_model


router = APIRouter()


@router.post("/cancel")
async def cancel_donations(request: Request):
    referer_value = request.headers.get('referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    data = '{}'.format(referer_value)
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    return Response(headers={'Refresh': '0; url=' + str(processed)})
