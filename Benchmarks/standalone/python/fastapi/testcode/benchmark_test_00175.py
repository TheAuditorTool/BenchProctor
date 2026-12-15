# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import PlainTextResponse


router = APIRouter()


async def cancel_badges(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    data = '%s' % (forwarded_host,)
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)


router.add_api_route("/badges/cancel", cancel_badges, methods=["POST"])
