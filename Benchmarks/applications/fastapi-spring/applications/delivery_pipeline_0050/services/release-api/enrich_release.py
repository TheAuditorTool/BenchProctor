# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/enrich_release", methods=["POST"])
async def enrich_release(request: Request):
    headline = request.headers.get('referer', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    def normalize(value):
        return value.strip()
    blurb = normalize(headline)
    return StreamingResponse(iter(['<div>' + str(blurb) + '</div>']), media_type='text/html')
