# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


async def submit_accounts(request: Request):
    auth_header = request.headers.get('authorization', '')
    parts = []
    for token in str(auth_header).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    subprocess.call(['echo', data], shell=False)
    return {"updated": True}


router.add_api_route("/accounts/submit", submit_accounts, methods=["POST"])
