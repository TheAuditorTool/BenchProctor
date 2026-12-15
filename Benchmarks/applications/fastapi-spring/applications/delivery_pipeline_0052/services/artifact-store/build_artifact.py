# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


async def build_artifact(request: Request):
    synopsis = (await request.form()).get('field', '')
    options = {'value': '', 'mode': 'plain'} | {'value': synopsis}
    citation = options['value']
    arr = np.array(json.loads(str(citation)))
    return JSONResponse({'items': int(arr.size)}, status_code=200)


router.post("/build_artifact")(build_artifact)
