# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/courses/confirm", methods=["POST"])
async def confirm_courses(request: Request):
    field = request.headers.get('x-forwarded-host', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    data = '%s' % str(field)
    segment_unit = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    if segment_unit is None:
        return JSONResponse({'error': 'not found'}, status_code=404)
    value = segment_unit['name']
    return JSONResponse({'name': str(value)}, status_code=200)
