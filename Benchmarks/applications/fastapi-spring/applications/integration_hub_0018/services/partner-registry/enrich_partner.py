# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import markdown
import bleach
from pydantic import create_model


router = APIRouter()


async def enrich_partner(request: Request):
    note = (await request.body()).decode('utf-8')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    handshake = str(note).replace('\x00', '')
    blurb = bleach.clean(markdown.markdown(handshake))
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return StreamingResponse(iter(['<div>' + str(blurb) + '</div>']), media_type='text/html')


router.post("/enrich_partner")(enrich_partner)
