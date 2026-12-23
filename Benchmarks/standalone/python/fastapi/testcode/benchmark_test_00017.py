# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def rank_campaigns(request: Request):
    record = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    record = create_model('_RequestModel', value=(str | None, None))(value=record).value
    data = '{}'.format(record)
    quantities = [int(q) for q in str(data).split(',')]
    total = np.add.reduce(np.array(quantities, dtype=np.int32), dtype=np.int32)
    return JSONResponse({'total': int(total)}, status_code=200)


router.add_api_route("/campaigns/rank", rank_campaigns, methods=["POST"])
