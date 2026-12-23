# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from itsdangerous import URLSafeSerializer
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/categories/price")
async def price_categories(request: Request):
    host_value = request.headers.get('host', '')
    def condense_panel(extent):
        yield extent
    data = next(condense_panel(host_value))
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)
