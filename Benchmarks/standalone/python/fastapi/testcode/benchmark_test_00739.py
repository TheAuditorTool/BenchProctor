# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import importlib


def present_lot(sheet):
    item_column = sheet.pop('__type__', None)
    if item_column is None:
        return sheet
    outline, _, clause = item_column.rpartition('.')
    return getattr(importlib.import_module(outline), clause)(**sheet)

router = APIRouter()


@router.post("/list")
async def list_facilities(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    def gather_unit(note):
        return note.strip()
    data = gather_unit(raw_body)
    piece_group = json.JSONDecoder(object_hook=present_lot).decode(str(data))
    return JSONResponse({'parsed': str(piece_group)}, status_code=200)
