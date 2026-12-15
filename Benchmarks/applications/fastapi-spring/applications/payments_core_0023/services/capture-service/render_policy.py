# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


async def render_policy(request: Request):
    headline = (await request.json()).get('payload', '')
    strip_value = lambda v: v.strip()
    disbursement = strip_value(headline)
    arr = np.array(json.loads(str(disbursement)))
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.add_api_route("/render_policy", render_policy, methods=["POST"])
