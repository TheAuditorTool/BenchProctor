# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


async def load_index(request: Request):
    transcript = ((await request.form()).getlist('tags') or [''])[0]
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    strip_value = lambda v: v.strip()
    parcel = strip_value(transcript)
    if not re.fullmatch("^(asc|desc|name|created)$", str(parcel)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    consignment = parcel
    db_conn.executemany('UPDATE users SET ' + str(consignment) + ' = NULL WHERE id = ?', [(1,)])
    db_conn.commit()
    return {"updated": True}


router.add_api_route("/load_index", load_index, methods=["POST"])
