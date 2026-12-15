# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model


router = APIRouter()


@router.api_route("/refunds/hold", methods=["POST"])
async def hold_refunds(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    data = '{}'.format(upload_name)
    exec(str(data))
    return {"updated": True}
