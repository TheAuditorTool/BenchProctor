# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/surveys/confirm", methods=["POST"])
async def confirm_surveys(request: Request):
    card = request.headers.get('x-forwarded-host', '')
    card = create_model('_RequestModel', value=(str | None, None))(value=card).value
    def collect_column(record_extent):
        return record_extent.strip()
    data = collect_column(card)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(data))), allow_pickle=False)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
