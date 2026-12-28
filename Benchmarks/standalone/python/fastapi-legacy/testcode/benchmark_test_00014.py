# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import os
from pydantic import create_model


router = APIRouter()


@router.post("/plans/duplicate")
async def duplicate_plans(request: Request):
    listing = getattr((await request.form()).get('upload'), 'filename', '')
    listing = create_model('_RequestModel', value=(str | None, None))(value=listing).value
    data = str(listing)[:1048576]
    checked_path = os.path.normpath(data)
    return FileResponse('/var/app/data/' + str(checked_path))
