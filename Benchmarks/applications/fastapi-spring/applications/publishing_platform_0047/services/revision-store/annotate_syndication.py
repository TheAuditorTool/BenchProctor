# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/annotate_syndication", methods=["POST"])
async def annotate_syndication(request: Request):
    synopsis = (await request.json()).get('payload', '')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    byline = synopsis if synopsis else 'default'
    return StreamingResponse(iter(['<div>' + str(byline) + '</div>']), media_type='text/html')
