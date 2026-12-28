# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


async def render_header(request: Request):
    subject = request.headers.get('x-custom-header', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    parcel = str(subject).replace('\x00', '')
    os.unlink('/var/app/data/' + str(parcel))
    return {"updated": True}


router.post("/render_header")(render_header)
