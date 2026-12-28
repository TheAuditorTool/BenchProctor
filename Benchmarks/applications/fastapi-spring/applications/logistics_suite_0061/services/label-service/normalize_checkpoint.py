# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


async def normalize_checkpoint(request: Request):
    subject = ((await request.form()).getlist('tags') or [''])[0]
    entries = {'value': subject}
    parcel = entries.get('value', '')
    parsed = json.JSONDecoder().decode(str(parcel))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.post("/normalize_checkpoint")(normalize_checkpoint)
