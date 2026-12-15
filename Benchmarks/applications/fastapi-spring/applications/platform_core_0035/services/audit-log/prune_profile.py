# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import bleach
from pydantic import create_model


router = APIRouter()


async def prune_profile(request: Request):
    subject = request.headers.get('referer', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    parts = []
    for token in str(subject).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    return StreamingResponse(iter(['<div>' + str(persona) + '</div>']), media_type='text/html')


router.post("/prune_profile")(prune_profile)
