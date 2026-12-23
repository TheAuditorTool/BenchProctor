# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from pydantic import create_model


router = APIRouter()


@router.post("/lots/prioritize")
async def prioritize_lots(request: Request):
    portion = getattr((await request.form()).get('upload'), 'filename', '')
    portion = create_model('_RequestModel', value=(str | None, None))(value=portion).value
    data = '%s' % str(portion)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return {"updated": True}
