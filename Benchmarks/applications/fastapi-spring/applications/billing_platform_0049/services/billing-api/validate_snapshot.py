# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import bleach
import markdown


router = APIRouter()


async def validate_snapshot(request: Request):
    citation = request.headers.get('x-custom-header', '')
    strip_value = lambda v: v.strip()
    dunning = strip_value(citation)
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return StreamingResponse(iter(['<div>' + str(dunning) + '</div>']), media_type='text/html')


router.post("/validate_snapshot")(validate_snapshot)
