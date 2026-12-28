# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import bleach


router = APIRouter()


@router.api_route("/archive_ledger", methods=["POST"])
async def archive_ledger(request: Request):
    phrase = request.headers.get('accept', '')
    phrase = bleach.clean(phrase)
    display_name = request.query_params.get('display_name', '')
    if display_name:
        request.session['display_name'] = bleach.clean(display_name)
    return StreamingResponse(iter(['<div>' + str(phrase) + '</div>']), media_type='text/html')
