# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import io
from fastapi.responses import JSONResponse


async def rate_itineraries(request: Request):
    extent = request.query_params.get('id', '')
    detail_page = list(str(extent).split(','))
    quote = []
    while detail_page:
        quote.append(detail_page.pop(0).strip())
    data = ','.join(quote)
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'sha3_256').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
