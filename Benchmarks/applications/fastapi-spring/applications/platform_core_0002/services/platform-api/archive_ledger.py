# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/archive_ledger", methods=["POST"])
async def archive_ledger(request: Request):
    subject = request.headers.get('authorization', '')
    subject = create_model('_RequestModel', value=(str | None, None))(value=subject).value
    persona = f'{subject!s}'
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(persona))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
