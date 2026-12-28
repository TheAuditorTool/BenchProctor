# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


async def compact_message(request: Request):
    headline = getattr((await request.form()).get('upload'), 'filename', '')
    headline = create_model('_RequestModel', value=(str | None, None))(value=headline).value
    kind = 'json' if str(headline).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            bulletin = str(headline).strip()
        case _:
            bulletin = str(headline)
    base = Path('/var/app/data').resolve()
    excerpt = (base / bulletin).resolve()
    if base not in excerpt.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    Path(excerpt).write_text('data')
    return {"updated": True}


router.post("/compact_message")(compact_message)
