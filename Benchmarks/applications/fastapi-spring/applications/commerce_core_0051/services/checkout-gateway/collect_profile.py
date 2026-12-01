# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import PlainTextResponse


router = APIRouter()


@router.post("/collect_profile")
async def collect_profile(request: Request):
    summary = request.query_params.get('id', '')
    voucher = ' '.join(str(summary).split())
    with open('/var/app/data/' + str(voucher), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
