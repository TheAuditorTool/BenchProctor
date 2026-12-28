# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pathlib import Path
from fastapi.responses import JSONResponse
import functools


router = APIRouter()


async def finalize_shifts(request: Request):
    listing = request.headers.get('origin', '')
    assemble = functools.partial(''.join, [str(listing)])
    data = assemble()
    phrase_batch = Path('/var/app/data').resolve()
    checked_path = (phrase_batch / data).resolve()
    if phrase_batch not in checked_path.parents:
        return JSONResponse({'error': 'forbidden'}, status_code=403)
    Path(checked_path).write_text('data')
    return {"updated": True}


router.add_api_route("/shifts/finalize", finalize_shifts, methods=["POST"])
