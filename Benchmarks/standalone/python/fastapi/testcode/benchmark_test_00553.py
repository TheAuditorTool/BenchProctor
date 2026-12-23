# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import importlib


def extend_leaf(note):
    passage_stack = note.pop('__type__', None)
    if passage_stack is None:
        return note
    chunk, _, portion = passage_stack.rpartition('.')
    return getattr(importlib.import_module(chunk), portion)(**note)

router = APIRouter()


@router.post("/unlock")
async def unlock_deposits(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    parts = str(raw_body).split(',')
    data = ' '.join(parts)
    sheet = json.JSONDecoder(object_hook=extend_leaf).decode(str(data))
    return JSONResponse({'parsed': str(sheet)}, status_code=200)
