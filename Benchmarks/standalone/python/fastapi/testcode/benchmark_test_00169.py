# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
from fastapi.responses import JSONResponse


router = APIRouter()


async def create_leases(request: Request):
    extent = request.query_params.get('id', '')
    detail_sheet = list(str(extent).split(','))
    quote = []
    while detail_sheet:
        quote.append(detail_sheet.pop(0).strip())
    data = ','.join(quote)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)


router.add_api_route("/leases/create", create_leases, methods=["POST"])
