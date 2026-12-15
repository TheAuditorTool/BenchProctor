# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from Crypto.Hash import SHA256
from fastapi.responses import JSONResponse


async def create_allocations(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    data = '{}'.format(tag_header)
    digest = SHA256.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
