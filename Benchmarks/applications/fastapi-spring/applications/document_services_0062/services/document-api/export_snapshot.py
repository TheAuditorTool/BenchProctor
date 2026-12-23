# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path
from fastapi.responses import JSONResponse
from starlette.responses import PlainTextResponse
import json


router = APIRouter()


async def export_snapshot(request: Request):
    excerpt = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    dossier = f'{excerpt!s}'
    base = Path('/var/app/data').resolve()
    addendum = (base / dossier).resolve()
    if base not in addendum.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    with open(addendum, 'r') as fh:
        content = fh.read()
    return PlainTextResponse(content)


router.add_api_route("/export_snapshot", export_snapshot, methods=["POST"])
