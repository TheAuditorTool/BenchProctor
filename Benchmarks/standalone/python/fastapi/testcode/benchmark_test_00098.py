# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import json


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.post("/split")
async def split_promotions(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    def arrange_tile(extent):
        yield extent
    data = next(arrange_tile(nested_value))
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    logging.info('User action: ' + str(data))
    return {"updated": True}
