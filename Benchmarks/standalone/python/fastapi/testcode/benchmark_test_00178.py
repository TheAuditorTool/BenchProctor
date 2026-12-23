# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pathlib import Path


router = APIRouter()


@router.post("/tenants/hold")
async def hold_tenants(request: Request):
    excerpt = (await request.form()).get('multipart_field', '')
    def deliver_block(panel_page):
        return panel_page.strip()
    data = deliver_block(excerpt)
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    Path(checked_path).write_text('data')
    return {"updated": True}
