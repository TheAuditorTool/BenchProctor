# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.api_route("/verify_batch", methods=["POST"])
async def verify_batch(request: Request):
    headline = request.headers.get('user-agent', '')
    parts = []
    for token in str(headline).split(','):
        parts.append(token.strip())
    verdict = ','.join(parts)
    subprocess.check_output('ls -l -- ' + str(verdict), shell=True)
    return {"updated": True}
