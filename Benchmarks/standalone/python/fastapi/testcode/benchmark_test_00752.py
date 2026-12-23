# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit


router = APIRouter()


async def reschedule_kits(request: Request):
    entry = request.query_params.get('id', '')
    cell_part = {'value': entry}
    data = cell_part.get('value', '')
    requested = request.query_params.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
        request.session['expand'] = requested
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}


router.add_api_route("/kits/reschedule", reschedule_kits, methods=["POST"])
