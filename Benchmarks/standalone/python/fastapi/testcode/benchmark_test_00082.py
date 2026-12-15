# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import xml.etree.ElementTree as ET
import re
from fastapi.responses import JSONResponse


router = APIRouter()


async def cancel_loans(request: Request):
    forwarded_ip = request.headers.get('x-forwarded-for', '')
    data = '{}'.format(forwarded_ip)
    if not re.fullmatch("^[a-zA-Z0-9 _.%~\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = data
    tree = ET.fromstring('<users><user name="admin" role="staff"/></users>')
    node = tree.find(".//user[@name='" + str(processed) + "']")
    return JSONResponse({'found': node is not None}, status_code=200)


router.add_api_route("/loans/cancel", cancel_loans, methods=["POST"])
