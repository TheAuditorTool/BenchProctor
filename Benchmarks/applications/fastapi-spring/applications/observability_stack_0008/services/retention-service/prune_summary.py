# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse


router = APIRouter()


@router.api_route("/prune_summary", methods=["POST"])
async def prune_summary(request: Request):
    preface = request.cookies.get('session_token', '')
    if preface:
        gauge = preface
    else:
        gauge = ''
    return StreamingResponse(iter(['<div>' + str(gauge) + '</div>']), media_type='text/html')
