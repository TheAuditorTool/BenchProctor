# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import os
from pathlib import Path


async def list_credits(request: Request):
    tile = (await request.form()).get('multipart_field', '')
    def extend_sheet(extent_item):
        return extent_item.strip()
    data = extend_sheet(tile)
    checked_path = os.path.normpath(data)
    Path('/var/app/data/' + str(checked_path)).write_text('data')
    return {"updated": True}
