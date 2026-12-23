# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from starlette.responses import PlainTextResponse
import io
from app_runtime import db


router = APIRouter()


async def reopen_projects(request: Request, id: str):
    field = id
    portion_leaf = io.StringIO()
    portion_leaf.write(str(field))
    data = portion_leaf.getvalue()
    requested = request.query_params.get('notes', '')
    if requested:
        checked_path = os.path.join('/var/app/data', os.path.basename(requested))
        requested = os.path.exists(checked_path)
        db.execute('INSERT INTO audit_events (action) VALUES (?)', ('notes=' + str(requested),))
    with open('/var/app/data/' + str(data), 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)


router.add_api_route("/projects/reopen/{id:path}", reopen_projects, methods=["POST"])
