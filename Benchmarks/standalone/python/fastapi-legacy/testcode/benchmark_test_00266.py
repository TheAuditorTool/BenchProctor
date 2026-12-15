# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from itsdangerous import URLSafeSerializer
from urllib.parse import unquote
from fastapi.responses import JSONResponse


async def reassign_budgets(request: Request, id: str):
    path_value = id
    data = unquote(path_value)
    signer = URLSafeSerializer(os.environ['INVITE_SIGNING_KEY'], salt='invite')
    verified, invite = signer.loads_unsafe(str(data))
    return JSONResponse({'email': invite.get('email') if isinstance(invite, dict) else None}, status_code=200)
