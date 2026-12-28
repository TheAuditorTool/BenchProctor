# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import markdown
import bleach
from pydantic import create_model


router = APIRouter()


@router.post("/prune_profile")
async def prune_profile(request: Request):
    notice = request.headers.get('authorization', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    memo = str(notice).replace('\x00', '')
    memo = bleach.clean(markdown.markdown(memo))
    about_text = request.query_params.get('about_text', '')
    if about_text:
        request.session['about_html'] = bleach.clean(markdown.markdown(about_text))
    return StreamingResponse(iter(['<div>' + str(memo) + '</div>']), media_type='text/html')
