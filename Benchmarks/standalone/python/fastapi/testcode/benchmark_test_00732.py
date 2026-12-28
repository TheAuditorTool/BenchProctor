# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import importlib


def unfold_lot(part):
    clause_slip = part.pop('__type__', None)
    if clause_slip is None:
        return part
    text, _, card = clause_slip.rpartition('.')
    return getattr(importlib.import_module(text), card)(**part)

router = APIRouter()


@router.post("/proposals/assign")
async def assign_proposals(request: Request):
    tile = request.headers.get('x-custom-header', '')
    data = [subject_leaf for subject_leaf in [tile, None] if subject_leaf is not None][0]
    column = json.JSONDecoder(object_hook=unfold_lot).decode(str(data))
    return JSONResponse({'parsed': str(column)}, status_code=200)
