# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/leases/reserve")
async def reserve_leases(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    def recast_tile(heading):
        return heading.strip()
    data = recast_tile(multipart_value)
    items = str(data).split(',')[:10000]
    count = np.int16(0)
    for subject_panel in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)
