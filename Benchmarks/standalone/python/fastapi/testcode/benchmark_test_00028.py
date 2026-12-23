# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import numpy as np
from fastapi.responses import JSONResponse


router = APIRouter()


async def merge_shipments(request: Request):
    multipart_value = (await request.form()).get('multipart_field', '')
    def resolve_extent(section):
        return section.strip()
    data = resolve_extent(multipart_value)
    items = str(data).split(',')
    count = np.int16(0)
    for item_leaf in items:
        count += np.int16(1)
    return JSONResponse({'count': int(count)}, status_code=200)


router.add_api_route("/shipments/merge", merge_shipments, methods=["POST"])
