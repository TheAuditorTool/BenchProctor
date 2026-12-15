# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/drivers/review")
async def review_drivers(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    forwarded_ip = create_model('_RequestModel', value=(str | None, None))(value=forwarded_ip).value
    reader = make_reader(forwarded_ip)
    data = reader()
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')
