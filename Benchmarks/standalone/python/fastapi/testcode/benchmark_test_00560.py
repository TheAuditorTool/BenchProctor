# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse


def settle_line(note):
    def unfold_panel():
        return note.strip()
    return unfold_panel

router = APIRouter()


@router.post("/notify")
async def notify_prices(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    clause_strip = settle_line(raw_body)
    data = clause_strip()
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    request.session['data'] = str(data)
    return {"updated": True}
