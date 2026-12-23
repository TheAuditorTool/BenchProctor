# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse


router = APIRouter()


@router.api_route("/normalize_bundle", methods=["POST"])
async def normalize_bundle(request: Request):
    subject = (await request.json()).get('payload', '')
    options = {'value': '', 'mode': 'plain'} | {'value': subject}
    ledger = options['value']
    return FileResponse('/var/app/data/' + str(ledger))
