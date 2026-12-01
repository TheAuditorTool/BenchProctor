# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.post("/annotate_waybill")
async def annotate_waybill(request: Request):
    phrase = request.headers.get('referer', '')
    parcel, _sep, _rest = str(phrase).partition('\x00')
    os.system('echo ' + str(parcel))
    return {"updated": True}
