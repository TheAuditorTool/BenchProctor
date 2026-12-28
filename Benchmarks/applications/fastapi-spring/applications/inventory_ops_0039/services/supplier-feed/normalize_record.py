# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def normalize_record(request: Request):
    snippet = request.headers.get('x-forwarded-host', '')
    snippet = create_model('_RequestModel', value=(str | None, None))(value=snippet).value
    backorder = str(snippet).replace('\x00', '')
    arr = np.array(json.loads(str(backorder)))
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.post("/normalize_record")(normalize_record)
