# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import markdown
import bleach


router = APIRouter()


@router.post("/annotate_manifest")
async def annotate_manifest(request: Request):
    subtitle = request.cookies.get('session_token', '')
    gauge = bytes.fromhex(subtitle).decode('utf-8', 'ignore')
    cohort = bleach.clean(markdown.markdown(gauge))
    return StreamingResponse(iter(['<div>' + str(cohort) + '</div>']), media_type='text/html')
