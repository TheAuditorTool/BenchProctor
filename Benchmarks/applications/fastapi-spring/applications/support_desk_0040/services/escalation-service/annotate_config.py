# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from sqlalchemy import text
from pydantic import create_model
from app_runtime import DB_PATH
from sqlalchemy import create_engine


_engine = create_engine("sqlite:///" + DB_PATH)

router = APIRouter()


@router.api_route("/annotate_config", methods=["POST"])
async def annotate_config(request: Request):
    wording = request.headers.get('accept', '')
    wording = create_model('_RequestModel', value=(str | None, None))(value=wording).value
    def normalize(value):
        return value.strip()
    grievance = normalize(wording)
    with _engine.connect() as conn:
        row = conn.scalar(text('SELECT * FROM users WHERE id = :id').bindparams(id=grievance))
    return JSONResponse({'found': row is not None}, status_code=200)
