# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path
from fastapi.responses import JSONResponse
import io
from pydantic import create_model


router = APIRouter()


@router.api_route("/deliveries/detail", methods=["POST"])
async def detail_deliveries(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    tag_header = create_model('_RequestModel', value=(str | None, None))(value=tag_header).value
    buffer = io.StringIO()
    buffer.write(str(tag_header))
    data = buffer.getvalue()
    base = Path('/var/app/data').resolve()
    candidate = (base / data).resolve()
    if base not in candidate.parents and candidate != base:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    checked_path = str(candidate)
    Path(checked_path).write_text('data')
    return {"updated": True}
