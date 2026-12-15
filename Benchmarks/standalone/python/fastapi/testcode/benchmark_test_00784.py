# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import os


router = APIRouter()


async def submit_tickets(request: Request):
    forwarded_host = request.headers.get('x-forwarded-host', '')
    parts = str(forwarded_host).split(',')
    data = ' '.join(parts)
    os.unlink('/var/app/data/' + str(data))
    return {"updated": True}


router.add_api_route("/tickets/submit", submit_tickets, methods=["POST"])
