# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi.responses import JSONResponse


router = APIRouter()


async def export_schedule(request: Request):
    transcript = (await request.body()).decode('utf-8')
    kind = 'json' if str(transcript).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            bulletin = str(transcript).strip()
        case _:
            bulletin = str(transcript)
    parsed = yaml.safe_load(bulletin)
    return JSONResponse({'parsed': str(parsed)}, status_code=200)


router.add_api_route("/export_schedule", export_schedule, methods=["POST"])
