# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
from starlette.responses import RedirectResponse


async def tally_itineraries(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    strip_value = lambda v: v.strip()
    data = strip_value(header_value)
    return RedirectResponse(url=str(data))
