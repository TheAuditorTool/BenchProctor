# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/appointments/show", methods=["POST"])
async def show_appointments(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data = ' '.join(str(upload_name).split())
    page = db.fetch_one('SELECT name FROM users WHERE id = ?', (str(data),))
    value = (page or {'name': 'anonymous'})['name']
    return JSONResponse({'name': str(value)}, status_code=200)
