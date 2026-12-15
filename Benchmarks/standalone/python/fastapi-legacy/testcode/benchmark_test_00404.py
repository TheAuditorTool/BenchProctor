# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from pydantic import BaseModel
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


class UserInput(BaseModel):
    payload: str = ''

router = APIRouter()


@router.api_route("/returns/approve", methods=["POST"])
async def approve_returns(request: Request, req: UserInput):
    json_value = req.payload
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = '%s' % (json_value,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(processed), 'status': 'active'}])
    return {"updated": True}
