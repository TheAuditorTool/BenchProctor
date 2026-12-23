# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from pydantic import create_model


async def finalize_tours(request: Request):
    field = request.headers.get('referer', '')
    field = create_model('_RequestModel', value=(str | None, None))(value=field).value
    data = str(field)[:1048576]
    checked_path = os.path.normpath(data)
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(checked_path))
    return {"updated": True}
