# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/fetch_bundle")
async def fetch_bundle(request: Request):
    caption = (request.headers.getlist('x-tag') or [''])[0]
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    def normalize(value):
        return value.strip()
    bulletin = normalize(caption)
    arr = np.array(json.loads(str(bulletin)))
    return JSONResponse({'items': int(arr.size)}, status_code=200)
