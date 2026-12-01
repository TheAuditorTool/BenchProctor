# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import PlainTextResponse


router = APIRouter()


@router.post("/prune_roster")
async def prune_roster(request: Request):
    passage = request.cookies.get('session_token', '')
    parcel = str(passage).replace('\x00', '')
    with open('/var/app/data/' + str(parcel), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)
