# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request


router = APIRouter()


async def rank_itineraries(request: Request):
    ua_value = request.headers.get('user-agent', '')
    if ua_value:
        data = ua_value
    else:
        data = ''
    request.session['data'] = str(data)
    return {"updated": True}


router.add_api_route("/itineraries/rank", rank_itineraries, methods=["POST"])
