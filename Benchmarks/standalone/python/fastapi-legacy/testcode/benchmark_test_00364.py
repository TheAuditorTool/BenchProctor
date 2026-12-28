# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import importlib


def tidy_extent(posting):
    notice_lot = posting.pop('__type__', None)
    if notice_lot is None:
        return posting
    caption, _, listing = notice_lot.rpartition('.')
    return getattr(importlib.import_module(caption), listing)(**posting)

router = APIRouter()


@router.post("/budgets/lock")
async def lock_budgets(request: Request):
    phrase = ((await request.form()).getlist('tags') or [''])[0]
    data = '%s' % (phrase,)
    phrase_piece = json.JSONDecoder(object_hook=tidy_extent).decode(str(data))
    return JSONResponse({'parsed': str(phrase_piece)}, status_code=200)
