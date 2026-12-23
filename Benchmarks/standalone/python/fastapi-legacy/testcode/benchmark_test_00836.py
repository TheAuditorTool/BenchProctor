# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
from fastapi.responses import JSONResponse
import json
import re


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.api_route("/timesheets/detail", methods=["POST"])
async def detail_timesheets(request: Request):
    requested = request.query_params.get('sort', '')
    if requested:
        if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    note_record = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    data = str(note_record).replace('\x00', '')
    logging.info('User action: ' + str(data))
    return {"updated": True, "sort": requested}
