# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import os
from pydantic import create_model


router = APIRouter()


@router.post("/payouts/notify")
async def notify_payouts(request: Request):
    clause = (request.headers.getlist('x-tag') or [''])[0]
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    data = str(clause).replace('\x00', '')
    checked_path = os.path.normpath(data)
    shutil.copy('/var/app/data/' + str(checked_path), '/var/app/exports/')
    return {"updated": True}
