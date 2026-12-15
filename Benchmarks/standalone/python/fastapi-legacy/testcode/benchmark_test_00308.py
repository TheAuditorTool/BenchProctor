# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from starlette.responses import RedirectResponse
from fastapi.responses import JSONResponse


router = APIRouter()


@router.api_route("/bookings/tally", methods=["POST"])
async def tally_bookings(request: Request):
    tag_value = ((await request.form()).getlist('tags') or [''])[0]
    data = '%s' % str(tag_value)
    target = str(data)
    if not target.startswith('/') or target.startswith('//') or '\\' in target or any(ord(ch) <= 32 for ch in target):
        return JSONResponse({'error': 'invalid redirect'}, status_code=400)
    processed = target
    return RedirectResponse(url=str(processed))
