# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import sys
from pydantic import create_model


router = APIRouter()


@router.post("/lock")
async def lock_events(request: Request):
    upload_name = getattr((await request.form()).get('upload'), 'filename', '')
    upload_name = create_model('_RequestModel', value=(str | None, None))(value=upload_name).value
    def normalize(value):
        return value.strip()
    data = normalize(upload_name)
    print('user action: ' + str(data), file=sys.stderr)
    return {"updated": True}
