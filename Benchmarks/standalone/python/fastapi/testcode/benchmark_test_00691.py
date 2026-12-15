# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
import re
from fastapi.responses import JSONResponse
from pydantic import create_model


router = APIRouter()


@router.api_route("/budgets/list", methods=["POST"])
async def list_budgets(request: Request):
    ua_value = request.headers.get('user-agent', '')
    ua_value = create_model('_RequestModel', value=(str | None, None))(value=ua_value).value
    if not re.fullmatch("^[a-zA-Z0-9 _.#%]+$", ua_value):
        return JSONResponse({'error': 'forbidden'}, status_code=400)
    processed = ua_value
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(processed), 'active'])
    return {"updated": True}
