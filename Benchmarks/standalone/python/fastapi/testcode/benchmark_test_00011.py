# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import hmac
import os
from fastapi.responses import JSONResponse
import io


router = APIRouter()


@router.post("/resume")
async def resume_payouts(request: Request):
    user_id = request.query_params.get('id', '')
    content = io.StringIO()
    content.write(str(user_id))
    data = content.getvalue()
    digest = hmac.new(os.environ['DIGEST_KEY'].encode(), str(data).encode(), 'sha256').hexdigest()
    return JSONResponse({'digest': str(digest)}, status_code=200)
