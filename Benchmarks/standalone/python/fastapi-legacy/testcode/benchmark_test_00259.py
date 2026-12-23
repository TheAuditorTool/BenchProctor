# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


def collect_group(remark):
    def adapt_entry():
        return remark.strip()
    return adapt_entry

router = APIRouter()


@router.post("/memberships/transfer")
async def transfer_memberships(request: Request):
    subject_slip = request.headers.get('x-forwarded-host', '')
    subject_slip = create_model('_RequestModel', value=(str | None, None))(value=subject_slip).value
    sample = collect_group(subject_slip)
    data = sample()
    result = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    if result is None:
        return JSONResponse({'error': 'not found'}, status_code=404)
    value = result['name']
    return JSONResponse({'name': str(value)}, status_code=200)
