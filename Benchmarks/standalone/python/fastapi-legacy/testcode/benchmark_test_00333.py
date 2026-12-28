# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os


async def transfer_courses(request: Request, id: str):
    caption = id
    parts = str(caption).split(',')
    data = ' '.join(parts)
    os.unlink('/var/app/data/' + str(data))
    return {"updated": True}
