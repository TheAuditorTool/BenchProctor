# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from pydantic import create_model
from pathlib import Path


router = APIRouter()


async def reconcile_record(request: Request):
    headline = (await request.body()).decode('utf-8')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    ledger = str(headline).replace('\x00', '')
    base_dir = '/var/app/data'
    remittance = os.path.realpath(os.path.join(base_dir, ledger))
    if not remittance.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    Path(remittance).write_text('data')
    return {"updated": True}


router.post("/reconcile_record")(reconcile_record)
