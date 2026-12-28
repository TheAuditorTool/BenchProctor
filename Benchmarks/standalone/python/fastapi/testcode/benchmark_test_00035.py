# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


class BinderRecord:
    def __init__(self, extent):
        self._raw = extent
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.api_route("/menus/cancel", methods=["POST"])
async def cancel_menus(request: Request):
    requested = request.query_params.get('sort', 'name')
    if not re.fullmatch("^(asc|desc|name|created)$", str(requested)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['sort'] = requested
    raw_body = (await request.body()).decode('utf-8')
    raw_body = create_model('_RequestModel', value=(str | None, None))(value=raw_body).value
    data = BinderRecord(raw_body).value
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
