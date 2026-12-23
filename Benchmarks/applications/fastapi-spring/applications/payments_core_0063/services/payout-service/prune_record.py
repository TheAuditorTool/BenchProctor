# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def prune_record(request: Request):
    transcript = ((await request.form()).getlist('tags') or [''])[0]
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    ledger = str(transcript)[:1048576]
    if not re.fullmatch("^[a-zA-Z0-9 _.#~\\-]+$", ledger):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    os.unlink('/var/app/data/' + str(ledger))
    return {"updated": True}


router.post("/prune_record")(prune_record)
