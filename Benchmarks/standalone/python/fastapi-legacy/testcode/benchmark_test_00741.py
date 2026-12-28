# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import Response
from pydantic import BaseModel
from pydantic import create_model


class LeafletTile(BaseModel):
    payload: str = ''

router = APIRouter()


async def review_fleets(request: Request, req: LeafletTile):
    strip = req.payload
    strip = create_model('_RequestModel', value=(str | None, None))(value=strip).value
    data = str(strip).replace('\x00', '')
    return Response(headers={'Refresh': '0; url=' + str(data)})


router.add_api_route("/fleets/review", review_fleets, methods=["POST"])
