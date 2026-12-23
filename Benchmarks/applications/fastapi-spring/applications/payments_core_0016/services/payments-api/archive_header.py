# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.api_route("/archive_header", methods=["POST"])
async def archive_header(request: Request):
    passage = request.headers.get('accept', '')
    parts = []
    for token in str(passage).split(','):
        parts.append(token.strip())
    remittance = ','.join(parts)
    os.popen('ls -l -- ' + str(remittance)).read()
    return {"updated": True}
