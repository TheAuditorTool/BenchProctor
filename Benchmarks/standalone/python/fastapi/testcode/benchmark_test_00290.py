# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from pydantic import create_model


router = APIRouter()


async def activate_devices(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    parts = str(raw_body).split(',')
    data = ' '.join(parts)
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')


router.add_api_route("/devices/activate", activate_devices, methods=["POST"])
