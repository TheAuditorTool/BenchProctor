# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/pin")
async def pin_categories(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    quote = list(str(raw_body).split(','))
    heading_tile = []
    while quote:
        heading_tile.append(quote.pop(0).strip())
    data = ','.join(heading_tile)
    tool = shutil.which(str(data)) or ''
    name = tool.rsplit('/', 1)[-1]
    return JSONResponse({'tool': name}, status_code=200)
