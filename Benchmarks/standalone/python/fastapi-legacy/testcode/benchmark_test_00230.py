# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import re


router = APIRouter()


async def activate_forecasts(request: Request, id: str):
    path_value = id
    data = re.fullmatch(r'(.*)', str(path_value), re.DOTALL).group(1)
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': str(data), 'status': 'active'}])
    return {"updated": True}


router.add_api_route("/forecasts/activate/{id:path}", activate_forecasts, methods=["POST"])
