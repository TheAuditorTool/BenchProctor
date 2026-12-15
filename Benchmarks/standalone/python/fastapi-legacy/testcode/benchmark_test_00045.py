# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
from fastapi.responses import JSONResponse
import functools


async def update_addresses(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    assemble = functools.partial(''.join, [str(tag_value)])
    data = assemble()
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
