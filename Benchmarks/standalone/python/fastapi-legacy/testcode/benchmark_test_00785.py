# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import zlib
from fastapi.responses import JSONResponse


router = APIRouter()


async def suspend_ratings(request: Request):
    accept_value = request.headers.get('accept', '')
    parts = str(accept_value).split(',')
    data = ' '.join(parts)
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/ratings/suspend", suspend_ratings, methods=["POST"])
