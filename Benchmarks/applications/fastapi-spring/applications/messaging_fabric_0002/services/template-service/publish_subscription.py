# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import StreamingResponse
import html
from pydantic import create_model


router = APIRouter()


async def publish_subscription(request: Request):
    phrase = (await request.json()).get('payload', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    parts = str(phrase).split(',')
    bulletin = ' '.join(parts)
    bulletin = html.escape(bulletin)
    return StreamingResponse(iter(['<div>' + str(bulletin) + '</div>']), media_type='text/html')


router.add_api_route("/publish_subscription", publish_subscription, methods=["POST"])
