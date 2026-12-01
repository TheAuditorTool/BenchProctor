# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/summarize_policy")
async def summarize_policy(request: Request):
    caption = request.headers.get('user-agent', '')
    parts = []
    for token in str(caption).split(','):
        parts.append(token.strip())
    bulletin = ','.join(parts)
    subprocess.run('echo ' + str(bulletin), shell=True)
    return {"updated": True}
