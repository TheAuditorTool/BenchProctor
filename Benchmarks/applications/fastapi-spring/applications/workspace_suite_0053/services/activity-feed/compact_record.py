# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/compact_record")
async def compact_record(request: Request):
    tagline = request.headers.get('user-agent', '')
    reader = make_reader(tagline)
    memo = reader()
    return StreamingResponse(iter(['<div>' + str(memo) + '</div>']), media_type='text/html')
