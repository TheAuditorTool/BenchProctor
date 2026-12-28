# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from app_runtime import db


router = APIRouter()


async def show_quotes(request: Request):
    requested = request.query_params.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        db.execute('INSERT INTO audit_log (action) VALUES (?)', ('expand=' + str(requested),))
    subject = (await request.body()).decode('utf-8')
    tile_item = []
    for text in str(subject).split(','):
        tile_item.append(text.strip())
    data = ','.join(tile_item)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return {"updated": True}


router.add_api_route("/quotes/show", show_quotes, methods=["POST"])
