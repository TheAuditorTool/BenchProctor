# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import bleach
from pydantic import create_model


router = APIRouter()


async def unlock_seasons(request: Request):
    upload_text = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    upload_text = create_model('_RequestModel', value=(str | None, None))(value=upload_text).value
    data, _sep, _rest = str(upload_text).partition('\x00')
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    return StreamingResponse(iter(['<div>' + str(data) + '</div>']), media_type='text/html')


router.add_api_route("/seasons/unlock", unlock_seasons, methods=["POST"])
