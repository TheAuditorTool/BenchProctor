# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


@router.post("/verify_token/{id:path}")
async def verify_token(request: Request, id: str):
    passage = request.path_params.get('id', '')
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    parts = str(passage).split(',')
    persona = ' '.join(parts)
    subprocess.call(['echo', persona], shell=False)
    return {"updated": True}
