# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/units/schedule", methods=["POST"])
async def schedule_units(request: Request):
    subject = ((await request.form()).getlist('tags') or [''])[0]
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    data = '%s' % (subject,)
    quantity = int(str(data))
    fragment_row = quantity * 1999
    if not -2147483648 <= fragment_row <= 2147483647:
        return JSONResponse({'error': 'quantity too large'}, status_code=400)
    total_cents = np.int32(fragment_row)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)
