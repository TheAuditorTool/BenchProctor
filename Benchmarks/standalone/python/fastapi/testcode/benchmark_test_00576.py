# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from pydantic import create_model


router = APIRouter()


@router.post("/segments/archive")
async def archive_segments(request: Request):
    extent = request.headers.get('referer', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    data = extent if extent else 'default'
    return Response(headers={'Refresh': '0; url=' + str(data)})
