# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
import re
from pydantic import create_model
from app_runtime import db_conn


router = APIRouter()


@router.api_route("/warranties/show", methods=["POST"])
async def show_warranties(request: Request):
    draft = getattr((await request.form()).get('upload'), 'filename', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    data = '%s' % (draft,)
    if not re.fullmatch("^(asc|desc|name|created).*$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    data = {'asc': 'id', 'desc': 'id', 'created': 'id'}.get(str(data), str(data))
    db_conn.executemany('UPDATE users SET locked = 1 WHERE id IN (SELECT id FROM users ORDER BY ' + str(data) + ' LIMIT ?)', [(10,)])
    db_conn.commit()
    return {"updated": True}
