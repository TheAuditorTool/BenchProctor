# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import bleach
from pydantic import create_model


router = APIRouter()


async def collect_index(request: Request):
    note = request.headers.get('x-forwarded-host', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    parts = []
    for token in str(note).split(','):
        parts.append(token.strip())
    footnote = ','.join(parts)
    footnote = bleach.clean(footnote)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    return StreamingResponse(iter(['<div>' + str(footnote) + '</div>']), media_type='text/html')


router.post("/collect_index")(collect_index)
