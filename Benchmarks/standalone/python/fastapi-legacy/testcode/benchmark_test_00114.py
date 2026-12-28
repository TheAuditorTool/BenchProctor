# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi import Form
from fastapi.responses import JSONResponse
import importlib


def unfold_tile(panel):
    paragraph_card = panel.pop('__type__', None)
    if paragraph_card is None:
        return panel
    phrase, _, page = paragraph_card.rpartition('.')
    return getattr(importlib.import_module(phrase), page)(**panel)

router = APIRouter()


@router.api_route("/positions/finalize", methods=["POST"])
async def finalize_positions(request: Request, field: str = Form('')):
    posting = field
    def combine_extent(portion_column):
        yield portion_column
    data = next(combine_extent(posting))
    section = json.JSONDecoder(object_hook=unfold_tile).decode(str(data))
    return JSONResponse({'parsed': str(section)}, status_code=200)
