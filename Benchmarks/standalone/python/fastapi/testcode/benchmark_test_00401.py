# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
import os
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


@router.api_route("/prescriptions/unlock", methods=["POST"])
async def unlock_prescriptions(request: Request):
    detail_row = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    detail_row = create_model('_RequestModel', value=(str | None, None))(value=detail_row).value
    def assemble_sheet(part):
        return part.strip()
    data = assemble_sheet(detail_row)
    requested = request.query_params.get('tab', '')
    if requested:
        if not re.fullmatch("^[a-zA-Z0-9_.#\\-]+$", requested):
            return JSONResponse({'error': 'forbidden'}, status_code=400)
    with _engine.connect() as conn:
        conn.exec_driver_sql("SELECT * FROM users WHERE name = '" + str(data) + "'")
    return {"updated": True, "tab": requested}
