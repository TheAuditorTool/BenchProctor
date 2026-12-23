# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def resolve_profile(request: Request):
    note = request.headers.get('user-agent', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    handshake = '%s' % (note,)
    arr = np.array(json.loads(str(handshake)))
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.post("/resolve_profile")(resolve_profile)
