# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from Crypto.Hash import SHA3_256
from fastapi.responses import JSONResponse
from pydantic import create_model


async def reassign_carriers(request: Request):
    content = (await request.form()).get('multipart_field', '')
    content = create_model('_RequestModel', value=(str | None, None))(value=content).value
    data = str(content)[:1048576]
    digest = SHA3_256.new(str(data).encode()).hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
