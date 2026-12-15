# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi import Form
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def transfer_jobs(request: Request, field: str = Form('')):
    field_value = field
    field_value = create_model('_RequestModel', value=(str | None, None))(value=field_value).value
    data, _sep, _rest = str(field_value).partition('\x00')
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)


router.add_api_route("/jobs/transfer", transfer_jobs, methods=["POST"])
