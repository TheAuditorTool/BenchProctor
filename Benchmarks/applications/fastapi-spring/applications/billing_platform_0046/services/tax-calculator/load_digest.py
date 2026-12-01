# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path
from starlette.responses import JSONResponse


class RequestPayload:
    def __init__(self, raw):
        self._raw = raw
    @property
    def value(self):
        return self._raw if self._raw is not None else ''

router = APIRouter()


@router.post("/load_digest")
async def load_digest(request: Request):
    remark = (await request.json()).get('payload', '')
    remittance = RequestPayload(remark).value
    base = Path('/var/app/data').resolve()
    candidate = (base / remittance).resolve()
    if base not in candidate.parents and candidate != base:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    arrears = str(candidate)
    Path(arrears).write_text('data')
    return {"updated": True}
