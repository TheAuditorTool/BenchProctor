# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from fastapi.responses import FileResponse
import os


router = APIRouter()


async def render_invoice(request: Request):
    memo = os.environ.get('BILLING_INPUT_0022', '')
    remittance = f'{memo!s}'
    return FileResponse('/var/app/data/' + str(remittance))


router.post("/render_invoice")(render_invoice)
