# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


@router.post("/enrich_dunning")
async def enrich_dunning(request: Request):
    subtitle = request.headers.get('x-custom-header', '')
    subtitle = create_model('_RequestModel', value=(str | None, None))(value=subtitle).value
    remittance = f'{subtitle!s}'
    os.unlink('/var/app/data/' + str(remittance))
    return {"updated": True}
