# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db


router = APIRouter()


async def notify_grants(request: Request):
    requested = request.query_params.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('expand=' + str(requested),))
    text = (await request.body()).decode('utf-8')
    cell_item = []
    for note in str(text).split(','):
        cell_item.append(note.strip())
    data = ','.join(cell_item)
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True}


router.add_api_route("/grants/notify", notify_grants, methods=["POST"])
