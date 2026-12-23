# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from fastapi.responses import JSONResponse


router = APIRouter()


async def archive_vehicles(request: Request, id: str):
    slot = id
    def collect_group(subject_slip):
        return subject_slip.strip()
    data = collect_group(slot)
    requested = request.query_params.get('threshold', '')
    if requested:
        try:
            requested = float(requested)
        except (TypeError, ValueError):
            return JSONResponse({'error': 'invalid number'}, status_code=400)
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True, "threshold": requested}


router.add_api_route("/vehicles/archive/{id:path}", archive_vehicles, methods=["POST"])
