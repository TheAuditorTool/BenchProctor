# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from itsdangerous import URLSafeSerializer
from fastapi.responses import JSONResponse
import io


router = APIRouter()


async def review_carriers(request: Request):
    field = request.headers.get('authorization', '')
    passage_strip = io.StringIO()
    passage_strip.write(str(field))
    data = passage_strip.getvalue()
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)


router.add_api_route("/carriers/review", review_carriers, methods=["POST"])
