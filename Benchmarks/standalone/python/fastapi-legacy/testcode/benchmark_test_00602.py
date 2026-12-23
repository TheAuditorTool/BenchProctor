# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import numpy as np
from fastapi import Form
from fastapi.responses import JSONResponse


router = APIRouter()


@router.post("/pin")
async def pin_forecasts(request: Request, field: str = Form('')):
    remark = field
    def regroup_card(passage_page):
        return passage_page.strip()
    data = regroup_card(remark)
    arr = np.array(json.loads(str(data)))
    return JSONResponse({'items': int(arr.size)}, status_code=200)
