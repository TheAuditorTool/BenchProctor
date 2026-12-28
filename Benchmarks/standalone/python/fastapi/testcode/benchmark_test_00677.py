# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
import os
from sqlalchemy import create_engine


class AlbumLot(BaseModel):
    payload: str = ''
_engine = create_engine("sqlite:///" + os.environ.get("DATABASE_PATH", "app.db"))

router = APIRouter()


@router.post("/clinics/pin")
async def pin_clinics(request: Request, req: AlbumLot):
    text = req.payload
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    strip_value = lambda v: v.strip()
    data = strip_value(text)
    if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
    with _engine.connect() as conn:
        conn.exec_driver_sql('SELECT * FROM users ORDER BY ' + str(data))
    return {"updated": True}
