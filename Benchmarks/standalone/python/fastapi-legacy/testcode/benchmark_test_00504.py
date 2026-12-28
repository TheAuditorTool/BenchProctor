# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import subprocess


async def reschedule_estimates(request: Request):
    part = request.headers.get('authorization', '')
    parts = str(part).split(',')
    data = ' '.join(parts)
    subprocess.call(['echo', data], shell=False)
    return {"updated": True}
