# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from pydantic import create_model


router = APIRouter()


async def reschedule_carriers(request: Request):
    summary = request.headers.get('user-agent', '')
    summary = create_model('_RequestModel', value=(str | None, None))(value=summary).value
    data = '%s' % str(summary)
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')


router.add_api_route("/carriers/reschedule", reschedule_carriers, methods=["POST"])
