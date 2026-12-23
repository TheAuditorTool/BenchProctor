# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from pydantic import create_model


router = APIRouter()


@router.post("/validate_roster")
async def validate_roster(request: Request):
    passage = getattr((await request.form()).get('upload'), 'filename', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    parts = str(passage).split(',')
    persona = ' '.join(parts)
    shutil.copy('/var/app/data/' + str(persona), '/var/app/exports/')
    return {"updated": True}
