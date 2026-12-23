# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.post("/load_schedule")
async def load_schedule(request: Request):
    paragraph = request.headers.get('referer', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    backorder = '%s' % (paragraph,)
    base = Path('/var/app/data').resolve()
    voucher = (base / backorder).resolve()
    if base not in voucher.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    Path(voucher).write_text('data')
    return {"updated": True}
