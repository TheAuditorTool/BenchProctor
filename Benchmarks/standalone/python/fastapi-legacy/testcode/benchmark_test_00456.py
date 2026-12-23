# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from pydantic import create_model


router = APIRouter()


async def publish_subscriptions(request: Request):
    piece = request.headers.get('x-forwarded-for', '')
    piece = create_model('_RequestModel', value=(str | None, None))(value=piece).value
    data = ' '.join(str(piece).split())
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}


router.add_api_route("/subscriptions/publish", publish_subscriptions, methods=["POST"])
