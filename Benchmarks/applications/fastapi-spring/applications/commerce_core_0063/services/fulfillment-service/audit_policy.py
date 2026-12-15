# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
import io
from pydantic import create_model


router = APIRouter()


async def audit_policy(request: Request):
    snippet = request.headers.get('x-custom-header', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    buffer = io.StringIO()
    buffer.write(str(snippet))
    voucher = buffer.getvalue()
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", voucher):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    backorder = voucher
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(backorder))
    return {"updated": True}


router.post("/audit_policy")(audit_policy)
