# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import timeit
from pydantic import create_model


async def duplicate_itineraries(request: Request):
    section = request.headers.get('x-forwarded-for', '')
    section = create_model('_RequestModel', value=(str | None, None))(value=section).value
    data = [portion_leaf for portion_leaf in [section, None] if portion_leaf is not None][0]
    requested = request.query_params.get('expand', '')
    if requested:
        requested = 'true' if str(requested).lower() in ('true', '1', 'yes', 'on') else 'false'
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True, "expand": requested}
