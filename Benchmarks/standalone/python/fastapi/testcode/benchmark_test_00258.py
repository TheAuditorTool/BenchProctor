# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from dataclasses import dataclass
from fastapi.responses import JSONResponse


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def reserve_kits(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    form = FormData(payload=tag_header)
    data = form.payload
    quantity = int(str(data))
    total_cents = np.int32(quantity) * np.int32(1999)
    return JSONResponse({'total_cents': int(total_cents)}, status_code=200)


router.add_api_route("/kits/reserve", reserve_kits, methods=["POST"])
