# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import PlainTextResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/build_window", methods=["POST"])
async def build_window(request: Request):
    summary = request.headers.get('x-custom-header', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    if summary:
        grievance = summary
    else:
        grievance = ''
    with open('/var/app/data/' + str(grievance), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
