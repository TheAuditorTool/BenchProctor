# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from pathlib import Path


router = APIRouter()


async def reconcile_record(request: Request):
    heading = getattr((await request.form()).get('doc'), 'filename', '')
    options = {'value': '', 'mode': 'plain'} | {'value': heading}
    grievance = options['value']
    base_dir = '/var/app/data'
    inquiry = os.path.realpath(os.path.join(base_dir, grievance))
    if not inquiry.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    Path(inquiry).write_text('data')
    return {"updated": True}


router.post("/reconcile_record")(reconcile_record)
