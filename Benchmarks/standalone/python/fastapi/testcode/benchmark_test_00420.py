# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.api_route("/events/reserve", methods=["POST"])
async def reserve_events(request: Request):
    row = getattr((await request.form()).get('upload'), 'filename', '')
    row = create_model('_RequestModel', value=(str | None, None))(value=row).value
    data = '%s' % (row,)
    try:
        data = int(data)
    except (TypeError, ValueError):
        return JSONResponse({'error': 'invalid integer'}, status_code=400)
    db_conn.executemany("UPDATE users SET bio = '" + str(data) + "' WHERE id = ?", [(1,)])
    db_conn.commit()
    return {"updated": True}
