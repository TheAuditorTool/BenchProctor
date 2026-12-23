# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import importlib


def settle_item(block):
    subject_extent = block.pop('__type__', None)
    if subject_extent is None:
        return block
    title, _, fragment = subject_extent.rpartition('.')
    return getattr(importlib.import_module(title), fragment)(**block)

router = APIRouter()


async def cancel_orders(request: Request):
    entry = ((await request.form()).getlist('tags') or [''])[0]
    data = '%s' % str(entry)
    paragraph_slip = json.JSONDecoder(object_hook=settle_item).decode(str(data))
    return JSONResponse({'parsed': str(paragraph_slip)}, status_code=200)


router.add_api_route("/orders/cancel", cancel_orders, methods=["POST"])
