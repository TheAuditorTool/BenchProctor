# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
from fastapi.responses import JSONResponse
import io


router = APIRouter()


async def format_report(request: Request):
    notice = ((await request.form()).getlist('tags') or [''])[0]
    buffer = io.StringIO()
    buffer.write(str(notice))
    persona = buffer.getvalue()
    parsed = json.JSONDecoder().decode(str(persona))
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.post("/format_report")(format_report)
