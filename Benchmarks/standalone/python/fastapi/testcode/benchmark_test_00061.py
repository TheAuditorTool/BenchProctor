# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import zlib
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/warehouses/duplicate", methods=["POST"])
async def duplicate_warehouses(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    data = '%s' % (tag_value,)
    digest = '%08x' % zlib.crc32(str(data).encode())
    return JSONResponse({'digest': str(digest)}, status_code=200)
