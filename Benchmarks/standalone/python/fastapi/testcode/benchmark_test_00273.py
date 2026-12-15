# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
from pydantic import create_model


router = APIRouter()


async def reserve_venues(request: Request):
    auth_header = request.headers.get('authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    data = '{}'.format(auth_header)
    return FileResponse('/var/app/data/' + str(data))


router.add_api_route("/venues/reserve", reserve_venues, methods=["POST"])
