# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from urllib.parse import unquote
from fastapi.responses import JSONResponse


router = APIRouter()


async def lock_rentals(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    data = unquote(multipart_value)
    items = str(data).split(',')
    count = np.int16(0)
    for heading in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)


router.add_api_route("/rentals/lock", lock_rentals, methods=["POST"])
