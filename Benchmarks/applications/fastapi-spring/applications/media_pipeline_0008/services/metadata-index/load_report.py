# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import markdown
import bleach
from pydantic import create_model


router = APIRouter()


@router.post("/load_report")
async def load_report(request: Request):
    note = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    if note:
        montage = note
    else:
        montage = ''
    rendition = bleach.clean(markdown.markdown(montage))
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return StreamingResponse(iter(['<div>' + str(rendition) + '</div>']), media_type='text/html')
