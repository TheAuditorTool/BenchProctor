# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from pydantic import create_model


router = APIRouter()


@router.post("/expenses/tally/{id:path}")
async def tally_expenses(request: Request, id: str):
    requested = request.query_params.get('area', '')
    if requested:
        snapshot = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        requested = snapshot.get(str(requested), '/')
        request.session['area'] = requested
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    data = str(path_value).replace('\x00', '')
    return Response(headers={'Refresh': '0; url=' + str(data)})
