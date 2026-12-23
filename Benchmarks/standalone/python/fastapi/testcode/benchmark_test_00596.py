# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse


def collect_stack(heading):
    def deliver_column():
        return heading.strip()
    return deliver_column

router = APIRouter()


async def pause_quotes(request: Request):
    fragment_column = request.headers.get('host', '')
    paragraph = collect_stack(fragment_column)
    data = paragraph()
    count = int(str(data))
    buffer = np.zeros(np.int32(count) * np.int32(4096), dtype=np.uint8)
    return JSONResponse({'allocated': int(buffer.size)}, status_code=200)


router.add_api_route("/quotes/pause", pause_quotes, methods=["POST"])
