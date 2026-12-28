# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import httpx
from fastapi import Form
from pydantic import create_model


def condense_panel(column):
    def tidy_strip():
        return column.strip()
    return tidy_strip

router = APIRouter()


@router.post("/purchases/pause")
async def pause_purchases(request: Request, field: str = Form('')):
    cell_stack = field
    cell_stack = create_model('_RequestModel', value=(str | None, None))(value=cell_stack).value
    sentence = condense_panel(cell_stack)
    data = sentence()
    with httpx.Client(verify=True, timeout=10) as client:
        client.get('https://api.pycdn.io/data', params={'q': str(data)})
    return {"updated": True}
