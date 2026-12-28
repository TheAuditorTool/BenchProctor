# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse


class PortfolioRecord:
    def __init__(self, draft):
        self._raw = draft
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.api_route("/returns/pin", methods=["POST"])
async def pin_returns(request: Request):
    tile_part = request.query_params.get('id', '')
    data = PortfolioRecord(tile_part).value
    return RedirectResponse(url=str(data))
