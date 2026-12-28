# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os


async def batch_memberships(request: Request):
    summary = request.headers.get('authorization', '')
    parts = str(summary).split(',')
    data = ' '.join(parts)
    os.system('echo ' + str(data))
    return {"updated": True}
