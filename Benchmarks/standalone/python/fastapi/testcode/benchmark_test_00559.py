# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import yaml


router = APIRouter()


@router.api_route("/dispatches/schedule", methods=["POST"])
async def schedule_dispatches(request: Request):
    raw_body = (await request.body()).decode('utf-8')
    data = str(raw_body).replace('\x00', '')
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return {"updated": True}
