# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
from fastapi.responses import JSONResponse


async def pin_portfolios(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    def values(item):
        yield item
    data = next(values(upload_name))
    digest = hashlib.sha256(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
