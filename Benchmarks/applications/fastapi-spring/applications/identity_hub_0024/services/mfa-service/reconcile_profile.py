# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.api_route("/reconcile_profile", methods=["POST"])
async def reconcile_profile(request: Request):
    passage = ((await request.form()).getlist('tags') or [''])[0]
    passage = create_model('_RequestModel', value=(str | None, None))(value=passage).value
    strip_value = lambda v: v.strip()
    persona = strip_value(passage)
    if not re.fullmatch("^(asc|desc|name|created)$", str(persona)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    db_conn.execute('SELECT * FROM users ORDER BY ' + str(persona))
    return {"updated": True}
