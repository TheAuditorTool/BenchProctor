# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import PlainTextResponse


router = APIRouter()


@router.api_route("/prune_profile", methods=["POST"])
async def prune_profile(request: Request):
    passage = request.headers.get('x-forwarded-host', '')
    def normalize(value):
        return value.strip()
    rendition = normalize(passage)
    montage = os.path.join('/var/app/data', os.path.basename(rendition))
    with open(montage, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
