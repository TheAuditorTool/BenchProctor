# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from pydantic import create_model


router = APIRouter()


@router.post("/vendors/update")
async def update_vendors(request: Request):
    extent = request.headers.get('referer', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    data = extent if extent else 'default'
    detail_sheet = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = detail_sheet.get(str(data), '/')
    return Response(headers={'Refresh': '0; url=' + str(data)})
