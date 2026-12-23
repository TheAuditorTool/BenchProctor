# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import ctypes
from fastapi.responses import JSONResponse
import numpy as np
from pydantic import create_model


def resolve_card(phrase):
    def restate_page():
        return phrase.strip()
    return restate_page

router = APIRouter()


@router.api_route("/discounts/merge", methods=["POST"])
async def merge_discounts(request: Request):
    row_lot = request.headers.get('user-agent', '')
    row_lot = create_model('_RequestModel', value=(str | None, None))(value=row_lot).value
    cell = resolve_card(row_lot)
    data = cell()
    count = int(str(data))
    try:
        with np.errstate(over='raise'):
            slot = np.uint32(count) * np.uint32(64)
    except (FloatingPointError, OverflowError):
        return JSONResponse({'error': 'record count too large'}, status_code=400)
    records = ctypes.create_string_buffer(int(slot))
    return JSONResponse({'allocated': len(records)}, status_code=200)
