# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from pydantic import create_model


router = APIRouter()


@router.api_route("/plans/update/{id:path}", methods=["POST"])
async def update_plans(request: Request, id: str):
    path_value = id
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    parts = str(path_value).split(',')
    data = ' '.join(parts)
    destinations = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    processed = destinations.get(str(data), '/')
    return Response(headers={'Refresh': '0; url=' + str(processed)})
