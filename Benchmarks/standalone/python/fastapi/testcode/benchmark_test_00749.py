# SPDX-License-Identifier: Apache-2.0
from fastapi import Request
import csv
from pydantic import BaseModel
from pydantic import create_model


class UserInput(BaseModel):
    payload: str = ''

async def duplicate_seasons(request: Request, req: UserInput):
    json_value = req.payload
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    if json_value:
        data = json_value
    else:
        data = ''
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}
