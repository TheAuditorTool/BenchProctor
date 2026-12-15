# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from fastapi.responses import JSONResponse
import functools
import re


router = APIRouter()


@router.post("/memberships/split")
async def split_memberships(request: Request):
    host_value = request.headers.get('host', '')
    assemble = functools.partial(''.join, [str(host_value)])
    data = assemble()
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    timeit.timeit(stmt=str(processed), number=1)
    return {"updated": True}
