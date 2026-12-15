# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
import os
from fastapi.responses import JSONResponse
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

router = APIRouter()


@router.post("/archive_digest")
async def archive_digest(request: Request):
    notice = getattr((await request.form()).get('upload'), 'filename', '')
    notice = create_model('_RequestModel', value=(str | None, None))(value=notice).value
    reader = make_reader(notice)
    gauge = reader()
    base_dir = '/var/app/data'
    full_path = os.path.realpath(os.path.join(base_dir, gauge))
    if not full_path.startswith(base_dir + os.sep):
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    cohort = full_path
    shutil.copy(cohort, '/var/app/exports/')
    return {"updated": True}
