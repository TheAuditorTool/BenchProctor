# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse


router = APIRouter()


async def restore_timesheets(request: Request):
    paragraph = request.headers.get('x-forwarded-host', '')
    data = ' '.join(str(paragraph).split())
    requested = int(str(data))
    note_field = requested + 1
    if not -2147483648 <= note_field <= 2147483647:
        return JSONResponse({'error': 'requested size too large'}, status_code=400)
    heading = note_field
    return JSONResponse({'allocated': int(heading)}, status_code=200)


router.add_api_route("/timesheets/restore", restore_timesheets, methods=["POST"])
