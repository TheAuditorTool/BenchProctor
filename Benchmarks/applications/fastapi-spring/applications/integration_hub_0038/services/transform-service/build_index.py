# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import bleach
import json
from pydantic import create_model


router = APIRouter()


async def build_index(request: Request):
    passage = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    handshake = '%s' % str(passage)
    caption = bleach.clean(handshake)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    return StreamingResponse(iter(['<div>' + str(caption) + '</div>']), media_type='text/html')


router.add_api_route("/build_index", build_index, methods=["POST"])
