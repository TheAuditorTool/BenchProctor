# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


async def normalize_message(request: Request):
    headline = (await request.json()).get('payload', '')
    options = {'value': '', 'mode': 'plain'} | {'value': headline}
    bulletin = options['value']
    os.unlink('/var/app/data/' + str(bulletin))
    return {"updated": True}


router.post("/normalize_message")(normalize_message)
