# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


@router.post("/detail/{id:path}")
async def detail_departments(request: Request, id: str):
    draft = id
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    data, caption_leaf, paragraph = str(draft).partition('\x00')
    subprocess.run('echo ' + str(data), shell=True)
    return {"updated": True}
