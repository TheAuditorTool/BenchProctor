# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request


router = APIRouter()


async def assign_locations(request: Request):
    subject = request.query_params.get('id', '')
    data = '{}'.format(subject)
    eval(str(data))
    return {"updated": True}


router.add_api_route("/locations/assign", assign_locations, methods=["POST"])
