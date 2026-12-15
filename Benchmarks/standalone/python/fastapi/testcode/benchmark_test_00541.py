# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from pydantic import create_model


router = APIRouter()


@router.api_route("/leads/submit", methods=["POST"])
async def submit_leads(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    data = ','.join(map(str.strip, str(tag_header).split(',')))
    return Response(headers={'Refresh': '0; url=' + str(data)})
