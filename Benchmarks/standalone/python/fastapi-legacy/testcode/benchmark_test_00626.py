# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import re
from fastapi.responses import JSONResponse


class ScrollPanel:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def estimate_campaigns(request: Request):
    paragraph = (await request.body()).decode('utf-8')
    data = ScrollPanel(paragraph).value
    if not re.fullmatch("^[\\t\\n\\r\\x20-\\x7e]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    request.session['data'] = str(data)
    return {"updated": True}
