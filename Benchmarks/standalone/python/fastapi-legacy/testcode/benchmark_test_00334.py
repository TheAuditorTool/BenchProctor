# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse


router = APIRouter()


async def hold_surveys(request: Request):
    paragraph = request.headers.get('x-forwarded-host', '')
    data = f'{paragraph!s}'
    return FileResponse('/var/app/data/' + str(data))


router.add_api_route("/surveys/hold", hold_surveys, methods=["POST"])
