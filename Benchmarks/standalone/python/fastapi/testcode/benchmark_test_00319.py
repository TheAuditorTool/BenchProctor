# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/itineraries/notify", methods=["POST"])
async def notify_itineraries(request: Request):
    sheet = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    data = '{}'.format(sheet)
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array([min(max(q, 0), 100000) for q in quantities], dtype=np.int64))
    return JSONResponse({'total': int(total)}, status_code=200)
