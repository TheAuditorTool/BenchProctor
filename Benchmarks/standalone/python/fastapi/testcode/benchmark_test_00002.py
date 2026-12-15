# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request


router = APIRouter()


@router.api_route("/returns/rate", methods=["POST"])
async def rate_returns(request: Request):
    host_value = request.headers.get('host', '')
    fields = {'value': host_value}
    data = fields.get('value', '')
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True}
