# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import base64
from pydantic import create_model
from app_runtime import db


router = APIRouter()


@router.api_route("/leases/cancel", methods=["POST"])
async def cancel_leases(request: Request):
    basic_user = base64.b64decode(request.headers.get('authorization', '').removeprefix('Basic ')).decode('utf-8', 'ignore').partition(':')[0]
    basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
    data, _sep, _rest = str(basic_user).partition('\x00')
    if request.session.get('role') != 'admin':
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    changed = db.execute('UPDATE resources SET owner = ? WHERE id = ?', ('archive', str(data)))
    return JSONResponse({'archived': changed.rowcount}, status_code=200)
