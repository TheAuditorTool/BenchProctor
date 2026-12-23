# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


@router.post("/inspections/assign")
async def assign_inspections(request: Request):
    clause = (await request.body()).decode('utf-8')
    clause = create_model('_RequestModel', value=(str | None, None))(value=clause).value
    data = '%s' % str(clause)
    os.unlink('/var/app/data/' + str(data))
    return {"updated": True}
