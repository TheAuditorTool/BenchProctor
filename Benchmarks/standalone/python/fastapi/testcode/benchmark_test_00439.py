# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/kits/reserve")
async def reserve_kits(request: Request):
    fragment = ((await request.form()).getlist('tags') or [''])[0]
    fragment = create_model('_RequestModel', value=(str | None, None))(value=fragment).value
    data = '%s' % (fragment,)
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)
