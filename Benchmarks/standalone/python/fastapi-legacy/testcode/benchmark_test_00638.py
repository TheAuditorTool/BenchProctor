# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from fastapi.responses import FileResponse
from fastapi.responses import JSONResponse
import json


class BundleLeaf:
    def __init__(self, element):
        self._raw = element
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


async def resume_tenants(request: Request):
    row_unit = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    data = BundleLeaf(row_unit).value
    record_id = int(str(data))
    if not os.path.isfile(f'/var/app/documents/{record_id}.pdf'):
        return JSONResponse({'error': 'not found'}, status_code=404)
    return FileResponse(f'/var/app/documents/{record_id}.pdf', media_type='application/pdf')


router.add_api_route("/tenants/resume", resume_tenants, methods=["POST"])
