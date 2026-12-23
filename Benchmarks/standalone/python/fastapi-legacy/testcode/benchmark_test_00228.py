# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from itsdangerous import URLSafeSerializer
from fastapi.responses import JSONResponse


router = APIRouter()


async def cancel_grants(request: Request):
    host_value = request.headers.get('host', '')
    def recast_sheet(chunk):
        yield chunk
    data = next(recast_sheet(host_value))
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    if not verified:
        return JSONResponse({'error': 'invalid invite'}, status_code=403)
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)


router.add_api_route("/grants/cancel", cancel_grants, methods=["POST"])
