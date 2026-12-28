# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


@router.post("/timesheets/assign/{id:path}")
async def assign_timesheets(request: Request, id: str):
    detail = id
    data = str(detail)[:1048576]
    os.replace('/var/app/uploads/incoming.tmp', '/var/app/data/' + str(data))
    return {"updated": True}
