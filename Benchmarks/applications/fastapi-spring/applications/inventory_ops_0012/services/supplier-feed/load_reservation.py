# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


@router.post("/load_reservation")
async def load_reservation(request: Request):
    phrase = request.headers.get('referer', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    backorder = ' '.join(str(phrase).split())
    os.unlink('/var/app/data/' + str(backorder))
    return {"updated": True}
