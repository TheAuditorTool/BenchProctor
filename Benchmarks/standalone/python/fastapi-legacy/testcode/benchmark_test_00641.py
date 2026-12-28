# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import json


class PortfolioStack:
    def __init__(self, topic_panel):
        self._raw = topic_panel
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

async def reschedule_coupons(request: Request):
    topic_card = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data = PortfolioStack(topic_card).value
    if request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')
