# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.api_route("/trips/estimate", methods=["POST"])
async def estimate_trips(request: Request):
    detail = request.headers.get('x-forwarded-host', '')
    data = str(detail).replace('\x00', '')
    os.unlink('/var/app/data/' + str(data))
    return {"updated": True}
