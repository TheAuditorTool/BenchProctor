# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml
from fastapi import Form


router = APIRouter()


@router.post("/resume")
async def resume_patients(request: Request, field: str = Form('')):
    field_value = field
    data = '{}'.format(field_value)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}
