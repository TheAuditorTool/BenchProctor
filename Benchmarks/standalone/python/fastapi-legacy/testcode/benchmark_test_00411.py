# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse


class PortfolioStack:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.api_route("/prices/reschedule", methods=["POST"])
async def reschedule_prices(request: Request):
    entry = (await request.body()).decode('utf-8')
    data = PortfolioStack(entry).value
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    request.session['data'] = str(data)
    return {"updated": True}
