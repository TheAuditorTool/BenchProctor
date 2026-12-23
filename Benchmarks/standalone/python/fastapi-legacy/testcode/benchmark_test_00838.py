# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse
from pydantic import create_model
import contextvars


preset_item: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


async def rank_addresses(request: Request):
    tile = request.query_params.get('id', '')
    tile = create_model('_RequestModel', value=(str | None, None))(value=tile).value
    preset_item.set(tile)
    data = preset_item.get()
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)


router.add_api_route("/addresses/rank", rank_addresses, methods=["POST"])
