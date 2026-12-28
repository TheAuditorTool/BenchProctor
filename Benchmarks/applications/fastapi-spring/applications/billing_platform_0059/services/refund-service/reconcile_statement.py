# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


async def reconcile_statement(request: Request):
    wording = (await request.json()).get('payload', '')
    remittance = [item for item in [wording, None] if item is not None][0]
    arr = np.array(json.loads(str(remittance)))
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.add_api_route("/reconcile_statement", reconcile_statement, methods=["POST"])
