# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
import os


router = APIRouter()


@router.post("/reconcile_payout")
async def reconcile_payout(request: Request):
    tagline = os.environ.get('PAYMENTS_INPUT_0036', '')
    ledger = ' '.join(str(tagline).split())
    subprocess.Popen('echo ' + str(ledger), shell=True).wait()
    return {"updated": True}
