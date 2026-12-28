# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import JSONResponse
from pydantic import create_model
from pathlib import Path


router = APIRouter()


@router.api_route("/audit_policy", methods=["POST"])
async def audit_policy(request: Request):
    phrase = getattr((await request.form()).get('upload'), 'filename', '')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    parcel = f'{phrase!s}'
    base_dir = '/var/app/data'
    consignment = os.path.realpath(os.path.join(base_dir, parcel))
    if not consignment.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    Path(consignment).write_text('data')
    return {"updated": True}
