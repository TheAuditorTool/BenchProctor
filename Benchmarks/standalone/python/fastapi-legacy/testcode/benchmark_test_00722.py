# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import Response
from pydantic import BaseModel
from fastapi.responses import JSONResponse
from pydantic import create_model


class CompendiumStrip(BaseModel):
    payload: str = ''
class BookletRecord:
    def __init__(self, quote):
        self._raw = quote
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/merge")
async def merge_coupons(request: Request, req: CompendiumStrip):
    requested = request.query_params.get('return_path', '/account')
    if not requested.startswith('/') or requested.startswith('//') or '\\' in requested or any(ord(sample_unit) <= 32 for sample_unit in requested):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    request.session['return_path'] = requested
    row = req.payload
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    data = BookletRecord(row).value
    caption = {'home': '/', 'orders': '/orders', 'account': '/account/settings'}
    data = caption.get(str(data), '/')
    return Response(status_code=302, headers={'Location': str(data)})
