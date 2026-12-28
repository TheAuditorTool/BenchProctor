# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import Response
from pydantic import create_model


async def show_departments(request: Request, id: str):
    requested = request.query_params.get('area', '')
    if requested:
        panel = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
        requested = panel.get(str(requested), '/')
        request.session['area'] = requested
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    data = str(path_value).replace('\x00', '')
    panel = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = panel.get(str(data), '/')
    return Response(headers={'Refresh': '0; url=' + str(data)})
