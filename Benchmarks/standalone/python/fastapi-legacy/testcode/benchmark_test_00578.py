# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import json


router = APIRouter()


async def close_lots(request: Request):
    remark = (json.loads((await request.body()).decode() or '{}').get('item') or {}).get('value', '')
    data = str(remark).replace('\x00', '')
    panel_extent = str(data)
    if panel_extent[:1] in ('=', '+', '-', '@', '\t', '\r'):
        panel_extent = "'" + panel_extent
    with open('/var/app/exports/contacts.csv', 'w', newline='') as fh:
        writer = csv.DictWriter(fh, fieldnames=['name', 'status'])
        writer.writeheader()
        writer.writerows([{'name': panel_extent, 'status': 'active'}])
    return {"updated": True}


router.add_api_route("/lots/close", close_lots, methods=["POST"])
