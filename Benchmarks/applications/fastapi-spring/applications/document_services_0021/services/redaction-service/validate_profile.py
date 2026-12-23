# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import os
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def validate_profile(request: Request):
    note = getattr((await request.form()).get('upload'), 'filename', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    base_dir = '/var/app/data'
    addendum = os.path.realpath(os.path.join(base_dir, note))
    if not addendum.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    shutil.copy(addendum, '/var/app/exports/')
    return {"updated": True}


router.post("/validate_profile")(validate_profile)
