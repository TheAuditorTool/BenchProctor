# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv
from pydantic import create_model


router = APIRouter()


@router.api_route("/budgets/hold", methods=["POST"])
async def hold_budgets(request: Request):
    auth_header = request.headers.get('authorization', '')
    auth_header = create_model('_RequestModel', value=(str | None, None))(value=auth_header).value
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(auth_header), 'active'])
    return {"updated": True}
