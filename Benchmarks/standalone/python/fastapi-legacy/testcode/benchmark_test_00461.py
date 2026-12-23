# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import importlib


def unfold_tile(remark):
    panel_extent = remark.pop('__type__', None)
    if panel_extent is None:
        return remark
    entry, _, section = panel_extent.rpartition('.')
    return getattr(importlib.import_module(entry), section)(**remark)

router = APIRouter()


@router.post("/expenses/unlock")
async def unlock_expenses(request: Request):
    fragment = ((await request.form()).getlist('tags') or [''])[0]
    recast_sheet = lambda portion_strip: portion_strip.strip()
    data = recast_sheet(fragment)
    title = json.JSONDecoder(object_hook=unfold_tile).decode(str(data))
    return JSONResponse({'parsed': str(title)}, status_code=200)
