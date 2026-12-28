# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import markdown
import bleach
from pydantic import create_model


router = APIRouter()


@router.api_route("/verify_ledger", methods=["POST"])
async def verify_ledger(request: Request):
    phrase = request.headers.get('x-forwarded-host', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    if phrase:
        rendition = phrase
    else:
        rendition = ''
    rendition = bleach.clean(markdown.markdown(rendition))
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return StreamingResponse(iter(['<div>' + str(rendition) + '</div>']), media_type='text/html')
