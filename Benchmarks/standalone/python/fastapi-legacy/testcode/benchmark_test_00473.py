# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import socket
import urllib.parse
from pydantic import create_model


router = APIRouter()


@router.post("/vouchers/rank")
async def rank_vouchers(request: Request):
    requested = request.query_params.get('section', 'catalog')
    requested = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(requested), '')
    panel = request.headers.get('accept', '')
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    data = '%s' % (panel,)
    extent_stack = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    extent_stack.close()
    return {"updated": True, "section": requested}
