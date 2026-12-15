# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import bleach


router = APIRouter()


async def merge_config(request: Request):
    quotation = request.headers.get('x-custom-header', '')
    strip_value = lambda v: v.strip()
    remittance = strip_value(quotation)
    dunning = bleach.clean(remittance)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    return StreamingResponse(iter(['<div>' + str(dunning) + '</div>']), media_type='text/html')


router.add_api_route("/merge_config", merge_config, methods=["POST"])
