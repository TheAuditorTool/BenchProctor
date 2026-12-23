# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


@router.post("/publish_charge")
async def publish_charge(request: Request):
    subtitle = request.headers.get('x-custom-header', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    remittance = f'{subtitle!s}'
    arrears = os.path.join('/var/app/data', os.path.basename(remittance))
    os.unlink(arrears)
    return {"updated": True}
