# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import PlainTextResponse


router = APIRouter()


async def format_stock(request: Request):
    blurb = request.cookies.get('session_token', '')
    restock = '%s' % str(blurb)
    backorder = os.path.join('/var/app/data', os.path.basename(restock))
    with open(backorder, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)


router.post("/format_stock")(format_stock)
