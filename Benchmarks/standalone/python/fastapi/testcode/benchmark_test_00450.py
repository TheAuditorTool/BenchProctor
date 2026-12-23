# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse


router = APIRouter()


async def batch_drivers(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    def tidy_row(card):
        return card.strip()
    data = tidy_row(raw_body)
    item_page = json.JSONDecoder().decode(str(data))
    return JSONResponse({'parsed': str(item_page)}, status_code=200)


router.add_api_route("/drivers/batch", batch_drivers, methods=["POST"])
