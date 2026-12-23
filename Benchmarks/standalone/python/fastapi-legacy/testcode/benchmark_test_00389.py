# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
import functools


router = APIRouter()


async def extend_teams(request: Request):
    element = (await request.body()).decode('utf-8')
    note_record = functools.partial(''.join, [str(element)])
    data = note_record()
    items = str(data).split(',')
    count = np.int16(0)
    try:
        with np.errstate(over='raise'):
            for outline in items:
                count = count + np.int16(1)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'too many items'}, status_code=400)
    return JSONResponse({'count': int(count)}, status_code=200)


router.add_api_route("/teams/extend", extend_teams, methods=["POST"])
