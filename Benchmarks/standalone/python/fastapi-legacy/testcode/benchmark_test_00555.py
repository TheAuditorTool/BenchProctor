# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/purchases/confirm", methods=["POST"])
async def confirm_purchases(request: Request):
    entry = (await request.form()).get('multipart_field', '')
    entry = create_model('_RequestModel', value=(str | None, None))(value=entry).value
    data = f'{entry!s}'
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
