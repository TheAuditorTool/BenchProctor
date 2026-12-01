# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/summarize_threshold")
async def summarize_threshold(request: Request):
    excerpt = request.headers.get('referer', '')
    parts = []
    for token in str(excerpt).split(','):
        parts.append(token.strip())
    handshake = ','.join(parts)
    subprocess.run('echo ' + str(handshake), shell=True)
    return {"updated": True}
