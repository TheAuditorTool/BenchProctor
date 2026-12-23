# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import PlainTextResponse
from pydantic import create_model


router = APIRouter()


@router.post("/price")
async def price_accounts(request: Request):
    listing = (await request.body()).decode('utf-8')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    sample_part = str(listing).split(',')
    data = ' '.join(sample_part)
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
