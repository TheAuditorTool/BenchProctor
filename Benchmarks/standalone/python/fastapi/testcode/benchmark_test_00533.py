# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from fastapi.responses import JSONResponse
import base64


class LedgerPart:
    def __init__(self, note):
        self._raw = note
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def rank_reviews(request: Request):
    cell_part = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    data = LedgerPart(cell_part).value
    try:
        data = float(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid number'}, status_code=400)
    request.app.state.active_tenant = str(data)
    return {"updated": True}
