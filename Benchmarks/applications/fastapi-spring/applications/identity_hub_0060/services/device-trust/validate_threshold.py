# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import bleach
import markdown


router = APIRouter()


async def validate_threshold(request: Request):
    paragraph = request.headers.get('accept', '')
    parts = []
    for token in str(paragraph).split(','):
        parts.append(token.strip())
    persona = ','.join(parts)
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return StreamingResponse(iter(['<div>' + str(persona) + '</div>']), media_type='text/html')


router.post("/validate_threshold")(validate_threshold)
