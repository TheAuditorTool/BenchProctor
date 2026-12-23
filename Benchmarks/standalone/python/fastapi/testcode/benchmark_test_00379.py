# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from Crypto.Hash import SHA3_256
from fastapi.responses import JSONResponse


async def approve_contracts(request: Request):
    piece = (await request.body()).decode('utf-8')
    data = ' '.join(str(piece).split())
    digest = SHA3_256.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
