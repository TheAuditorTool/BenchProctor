# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


async def prune_record(request: Request):
    synopsis = getattr((await request.form()).get('upload'), 'filename', '')
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(synopsis))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.post("/prune_record")(prune_record)
