# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import PlainTextResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/balances/approve", methods=["POST"])
async def approve_balances(request: Request):
    auth_header = request.headers.get('authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    def values(item):
        yield item
    data = next(values(auth_header))
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
