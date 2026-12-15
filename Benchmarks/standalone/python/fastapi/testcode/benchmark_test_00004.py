# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import timeit
from pydantic import create_model


router = APIRouter()


@router.api_route("/warehouses/update", methods=["POST"])
async def update_warehouses(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    fields = {'value': upload_name}
    data = fields.get('value', '')
    timeit.timeit(stmt=str(data), number=1)
    return {"updated": True}
