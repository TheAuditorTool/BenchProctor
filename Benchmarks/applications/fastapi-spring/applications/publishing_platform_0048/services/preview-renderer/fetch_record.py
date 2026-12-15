# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import json


router = APIRouter()


async def fetch_record(request: Request):
    phrase = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    kind = 'json' if str(phrase).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            addendum = str(phrase).strip()
        case _:
            addendum = str(phrase)
    return FileResponse('/var/app/data/' + str(addendum))


router.post("/fetch_record")(fetch_record)
