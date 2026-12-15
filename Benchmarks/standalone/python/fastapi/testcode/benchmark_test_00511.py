# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import csv


router = APIRouter()


@router.api_route("/fulfillments/show/{id:path}", methods=["POST"])
async def show_fulfillments(request: Request, id: str):
    path_value = id
    with open('/var/app/exports/contacts.csv', 'a', newline='') as fh:
        csv.writer(fh).writerow([str(path_value), 'active'])
    return {"updated": True}
