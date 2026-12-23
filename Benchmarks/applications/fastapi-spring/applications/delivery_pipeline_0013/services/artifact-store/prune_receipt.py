# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import html
from pydantic import create_model


router = APIRouter()


async def prune_receipt(request: Request):
    caption = request.headers.get('referer', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    strip_value = lambda v: v.strip()
    subject = strip_value(caption)
    subject = html.escape(subject)
    return StreamingResponse(iter(['<div>' + str(subject) + '</div>']), media_type='text/html')


router.add_api_route("/prune_receipt", prune_receipt, methods=["POST"])
