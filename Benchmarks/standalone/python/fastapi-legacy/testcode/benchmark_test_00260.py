# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import zlib
from fastapi.responses import JSONResponse
from pydantic import create_model


async def rank_discounts(request: Request):
    slot = (await request.form()).get('multipart_field', '')
    slot = create_model('_RequestModel', value=(str | None, None))(value=slot).value
    data = str(slot).replace('\x00', '')
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JSONResponse({'digest': str(digest)}, status_code=200)
