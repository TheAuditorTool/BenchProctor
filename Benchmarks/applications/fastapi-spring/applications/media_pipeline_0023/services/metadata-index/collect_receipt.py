# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess


router = APIRouter()


@router.post("/collect_receipt")
async def collect_receipt(request: Request):
    quotation = (await request.form()).get('field', '')
    montage = str(quotation).replace('\x00', '')
    subprocess.run('echo ' + str(montage), shell=True)
    return {"updated": True}
