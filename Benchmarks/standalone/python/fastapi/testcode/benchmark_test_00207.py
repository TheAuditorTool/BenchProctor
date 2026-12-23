# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from pydantic import create_model


async def close_jobs(request: Request):
    draft = request.headers.get('x-forwarded-host', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    data = '{}'.format(draft)
    os.system('echo ' + str(data))
    return {"updated": True}
