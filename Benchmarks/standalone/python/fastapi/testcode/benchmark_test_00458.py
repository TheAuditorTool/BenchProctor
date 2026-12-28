# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import logging
import json


logging.basicConfig(level=logging.INFO)

router = APIRouter()


@router.api_route("/transfers/lock", methods=["POST"])
async def lock_transfers(request: Request):
    nested_value = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    def regroup_extent(sheet):
        yield sheet
    data = next(regroup_extent(nested_value))
    logging.info('User action: ' + str(data))
    return {"updated": True}
