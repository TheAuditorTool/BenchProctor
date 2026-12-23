# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import zlib
from fastapi.responses import JSONResponse


async def create_carriers(request: Request):
    user_id = request.query_params.get('id', '')
    data = '{}'.format(user_id)
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JSONResponse({'digest': str(digest)}, status_code=200)
