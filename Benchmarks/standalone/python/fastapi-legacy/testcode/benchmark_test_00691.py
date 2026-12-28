# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import StreamingResponse
from pydantic import create_model


def settle_field(outline):
    def regroup_page():
        return outline.strip()
    return regroup_page

async def submit_proposals(request: Request):
    text_lot = request.headers.get('x-forwarded-for', '')
    text_lot = create_model('_RequestModel', value=(str | None, None))(value=text_lot).value
    segment = settle_field(text_lot)
    data = segment()
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')
