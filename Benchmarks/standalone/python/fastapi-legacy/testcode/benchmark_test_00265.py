# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from pydantic import create_model


router = APIRouter()


@router.api_route("/branches/merge", methods=["POST"])
async def merge_branches(request: Request):
    referer_value = request.headers.get('referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    def normalize(value):
        return value.strip()
    data = normalize(referer_value)
    return Response(headers={'Refresh': '0; url=' + str(data)})
