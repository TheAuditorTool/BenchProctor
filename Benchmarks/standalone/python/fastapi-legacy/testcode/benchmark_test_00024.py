# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hashlib
import io
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/archive")
async def archive_payouts(request: Request):
    user_id = request.query_params.get('id', '')
    data = ' '.join(str(user_id).split())
    digest = hashlib.file_digest(io.BytesIO(str(data).encode()), 'md5').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
