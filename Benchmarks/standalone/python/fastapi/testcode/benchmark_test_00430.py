# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse


class VolumeTile:
    def __init__(self, paragraph):
        self._raw = paragraph
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/payments/approve")
async def approve_payments(request: Request):
    listing_record = request.query_params.get('id', '')
    data = VolumeTile(listing_record).value
    sentence = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = sentence.get(str(data), '/')
    return RedirectResponse(url=str(data))
