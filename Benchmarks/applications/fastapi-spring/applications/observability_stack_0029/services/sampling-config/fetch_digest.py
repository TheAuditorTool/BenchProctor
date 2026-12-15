# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import base64


router = APIRouter()


@router.post("/fetch_digest")
async def fetch_digest(request: Request):
    tagline = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    return StreamingResponse(iter(['<div>' + str(tagline) + '</div>']), media_type='text/html')
