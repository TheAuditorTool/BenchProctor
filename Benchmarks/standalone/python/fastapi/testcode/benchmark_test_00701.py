# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import timeit
from fastapi.responses import JSONResponse
import re


def make_reader(raw):
    def read():
        return raw.strip()
    return read

async def price_campaigns(request: Request):
    user_id = request.query_params.get('id', '')
    reader = make_reader(user_id)
    data = reader()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    timeit.timeit(stmt=str(processed), number=1)
    return {"updated": True}
