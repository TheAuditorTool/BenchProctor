# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.api_route("/resolve_index", methods=["POST"])
async def resolve_index(request: Request):
    passage = request.cookies.get('session_token', '')
    parts = []
    for token in str(passage).split(','):
        parts.append(token.strip())
    rendition = ','.join(parts)
    subprocess.check_output('ls -l -- ' + str(rendition), shell=True)
    return {"updated": True}
