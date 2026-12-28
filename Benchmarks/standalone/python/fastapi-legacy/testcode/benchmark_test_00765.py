# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


@router.post("/unlock")
async def unlock_trainings(request: Request):
    phrase = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    parts = []
    for token in str(phrase).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    subprocess.Popen('echo ' + str(data), shell=True).wait()
    return {"updated": True}
