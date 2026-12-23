# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import json
from dataclasses import dataclass
from fastapi.responses import JSONResponse
from pydantic import create_model
import importlib


@dataclass
class LogbookSheet:
    payload: str
    content_type: str = 'text/plain'
def extend_leaf(outline):
    tile_piece = outline.pop('__type__', None)
    if tile_piece is None:
        return outline
    clause, _, portion = tile_piece.rpartition('.')
    return getattr(importlib.import_module(clause), portion)(**outline)

async def reopen_articles(request: Request):
    sheet = request.headers.get('authorization', '')
    sheet = create_model('_RequestModel', value=(str | None, None))(value=sheet).value
    page_leaf = LogbookSheet(payload=sheet)
    data = page_leaf.payload
    note = json.JSONDecoder(object_hook=extend_leaf).decode(str(data))
    return JSONResponse({'parsed': str(note)}, status_code=200)
