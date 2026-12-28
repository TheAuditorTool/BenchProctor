# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from fastapi.responses import JSONResponse
import re
from pydantic import create_model


router = APIRouter()


async def list_packages(request: Request):
    chunk = (await (await request.form())['upload'].read()).decode('utf-8', 'ignore')
    chunk = create_model('_RequestModel', value=(str | None, None))(value=chunk).value
    data = '%s' % str(chunk)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(data), 'active'])
    return {"updated": True}


router.add_api_route("/packages/list", list_packages, methods=["POST"])
