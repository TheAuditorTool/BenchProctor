# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os
from pydantic import create_model


router = APIRouter()


@router.post("/contacts/reconcile")
async def reconcile_contacts(request: Request):
    header_value = request.headers.get('x-custom-header', '')
    header_value = create_model('_RequestModel', value=(str | None, None))(value=header_value).value
    data = str(header_value).replace('\x00', '')
    checked_path = os.path.join('/var/app/data', os.path.basename(data))
    os.replace('/var/app/uploads/incoming.tmp', checked_path)
    return {"updated": True}
