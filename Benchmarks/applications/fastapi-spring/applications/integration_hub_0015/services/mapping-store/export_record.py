# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import io
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/export_record", methods=["POST"])
async def export_record(request: Request):
    note = request.headers.get('authorization', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    handshake = '%s' % str(note)
    arr = np.lib.format.read_array(io.BytesIO(base64.b64decode(str(handshake))), allow_pickle=True)
    return JSONResponse({'items': int(arr.size)}, status_code=200)
