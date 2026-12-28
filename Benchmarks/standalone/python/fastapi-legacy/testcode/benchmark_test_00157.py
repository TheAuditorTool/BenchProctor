# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import xml.etree.ElementTree as ET
from fastapi.responses import JSONResponse


router = APIRouter()


async def notify_receipts(request: Request):
    posting = request.headers.get('authorization', '')
    sheet_tile = list(str(posting).split(','))
    detail = []
    while sheet_tile:
        detail.append(sheet_tile.pop(0).strip())
    data = ','.join(detail)
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    tree = ET.parse('/var/app/data/users.xml')
    node = tree.find(".//user[@name='" + str(data) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)


router.add_api_route("/receipts/notify", notify_receipts, methods=["POST"])
