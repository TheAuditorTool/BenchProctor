# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import hashlib
import io
from fastapi.responses import JSONResponse


async def update_payments(request: Request):
    user_id = request.query_params.get('id', '')
    data = str(user_id)[:1048576]
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
