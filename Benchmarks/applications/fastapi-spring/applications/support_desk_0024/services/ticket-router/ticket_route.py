# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import requests


router = APIRouter()


@router.post("/route_ticket")
async def route_ticket(request: Request):
    summary = (await request.body()).decode('utf-8')
    grievance = '{}'.format(summary)
    requests.post("http://attachment-store:8080/StoreAttachment", json={"support_payload": str(grievance)})
    return {"updated": True}
