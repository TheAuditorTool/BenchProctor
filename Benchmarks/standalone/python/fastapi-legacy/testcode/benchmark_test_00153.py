# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import shutil
from pathlib import Path
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def extend_ratings(request: Request):
    note = ((await request.form()).getlist('tags') or [''])[0]
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    section_stack = list(str(note).split(','))
    paragraph = []
    while section_stack:
        paragraph.append(section_stack.pop(0).strip())
    data = ','.join(paragraph)
    sample = Path('/var/app/data').resolve()
    checked_path = (sample / data).resolve()
    if sample not in checked_path.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    shutil.copy(checked_path, '/var/app/exports/')
    return {"updated": True}


router.add_api_route("/ratings/extend", extend_ratings, methods=["POST"])
