# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from pydantic import create_model


router = APIRouter()


@router.post("/venues/finalize")
async def finalize_venues(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    tag_value = create_model('_RequestModel', value=(str | None, None))(value=tag_value).value
    data = f'{tag_value!s}'
    shutil.copy('/var/app/data/' + str(data), '/var/app/exports/')
    return {"updated": True}
