# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model
from pathlib import Path


router = APIRouter()


@router.api_route("/vehicles/close", methods=["POST"])
async def close_vehicles(request: Request):
    xml_value = (await request.body()).decode('utf-8')
    xml_value = create_model('_RequestModel', value=(str | None, None))(value=xml_value).value
    parts = str(xml_value).split(',')
    data = ' '.join(parts)
    Path('/var/app/data/' + str(data)).write_text('data')
    return {"updated": True}
