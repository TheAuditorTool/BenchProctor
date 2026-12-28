# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
from pydantic import create_model


router = APIRouter()


@router.post("/cancel")
async def cancel_partners(request: Request):
    extent = ((await request.form()).getlist('tags') or [''])[0]
    extent = create_model('_RequestModel', value=(str | None, None))(value=extent).value
    unfold_tile = lambda paragraph_sheet: paragraph_sheet.strip()
    data = unfold_tile(extent)
    panel = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    panel.close()
    return {"updated": True}
