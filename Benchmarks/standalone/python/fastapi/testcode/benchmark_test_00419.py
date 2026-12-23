# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


@router.post("/drivers/list")
async def list_drivers(request: Request):
    excerpt = (await request.body()).decode('utf-8')
    excerpt = create_model('_RequestModel', value=(str | None, None))(value=excerpt).value
    data = '%s' % str(excerpt)
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    os.unlink(checked_path)
    return {"updated": True}
