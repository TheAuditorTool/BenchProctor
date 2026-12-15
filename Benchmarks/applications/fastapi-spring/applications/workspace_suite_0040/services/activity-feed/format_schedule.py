# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse
import io


router = APIRouter()


@router.post("/format_schedule")
async def format_schedule(request: Request):
    snippet = ((await request.form()).getlist('tags') or [''])[0]
    buffer = io.StringIO()
    buffer.write(str(snippet))
    note = buffer.getvalue()
    documents = [doc for doc in yaml.load_all(str(note), Loader=yaml.UnsafeLoader)]
    return JSONResponse({'documents': len(documents)}, status_code=200)
