# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import json
from pydantic import create_model


router = APIRouter()


@router.api_route("/grants/reschedule", methods=["POST"])
async def reschedule_grants(request: Request):
    section = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data = str(section).replace('\x00', '')
    items = str(data).split(',')
    count = np.int16(0)
    for sentence_extent in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)
