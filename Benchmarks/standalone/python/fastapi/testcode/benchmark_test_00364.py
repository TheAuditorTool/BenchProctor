# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import functools
import re
from pydantic import create_model


router = APIRouter()


async def merge_transfers(request: Request):
    requested = request.query_params.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    strip = (request.headers.getlist('x-tag') or [''])[0]
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    page_column = functools.partial(''.join, [str(strip)])
    data = page_column()
    with open('output.csv', 'a') as fh:
        fh.write(str(data) + ',data\n')
    return {"updated": True, "sort": requested}


router.add_api_route("/transfers/merge", merge_transfers, methods=["POST"])
