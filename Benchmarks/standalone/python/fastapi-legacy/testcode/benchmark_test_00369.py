# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import re
from fastapi.responses import JSONResponse
from pydantic import create_model
import contextvars


almanac_sheet: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

router = APIRouter()


async def prioritize_departments(request: Request):
    extent = request.headers.get('accept', '')
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    almanac_sheet.set(extent)
    data = almanac_sheet.get()
    if not re.fullmatch("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$", data):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}


router.add_api_route("/departments/prioritize", prioritize_departments, methods=["POST"])
