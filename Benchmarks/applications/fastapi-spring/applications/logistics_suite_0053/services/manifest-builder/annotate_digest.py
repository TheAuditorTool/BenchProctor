# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


async def annotate_digest(request: Request):
    heading = request.headers.get('x-forwarded-host', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    strip_value = lambda v: v.strip()
    parcel = strip_value(heading)
    os.system('echo ' + str(parcel))
    return {"updated": True}


router.add_api_route("/annotate_digest", annotate_digest, methods=["POST"])
