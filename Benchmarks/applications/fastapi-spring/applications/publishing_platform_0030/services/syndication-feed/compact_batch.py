# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
from app_runtime import db


router = APIRouter()


async def compact_batch(request: Request):
    transcript = db.fetch_one('SELECT name FROM users LIMIT 1')['name']
    options = {'value': '', 'mode': 'plain'} | {'value': transcript}
    byline = options['value']
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(byline))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.post("/compact_batch")(compact_batch)
