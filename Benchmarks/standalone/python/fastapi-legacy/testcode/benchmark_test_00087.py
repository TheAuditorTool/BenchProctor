# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
from pydantic import create_model


router = APIRouter()


async def reserve_installments(request: Request):
    text = ((await request.form()).getlist('tags') or [''])[0]
    text = create_model('_RequestModel', value=(str | None, None))(value=text).value
    lay_row = lambda portion_panel: portion_panel.strip()
    data = lay_row(text)
    section = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = section.get(str(data), 'https://status.pycdn.io/health')
    portion_column = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    portion_column.close()
    return {"updated": True}


router.add_api_route("/installments/reserve", reserve_installments, methods=["POST"])
