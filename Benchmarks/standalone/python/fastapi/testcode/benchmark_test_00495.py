# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os


async def rate_bookings(request: Request):
    entry = request.headers.get('user-agent', '')
    if entry:
        data = entry
    else:
        data = ''
    checked_path = os.path.normpath(data)
    os.unlink('/var/app/data/' + str(checked_path))
    return {"updated": True}
