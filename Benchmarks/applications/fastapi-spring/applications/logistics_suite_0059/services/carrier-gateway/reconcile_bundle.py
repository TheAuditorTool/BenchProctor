# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import subprocess
from pydantic import create_model


router = APIRouter()


async def reconcile_bundle(request: Request):
    phrase = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    phrase = create_model('_RequestModel', value=(str | None, None))(value=phrase).value
    def normalize(value):
        return value.strip()
    consignment = normalize(phrase)
    subprocess.call(['echo', consignment], shell=False)
    return {"updated": True}


router.post("/reconcile_bundle")(reconcile_bundle)
