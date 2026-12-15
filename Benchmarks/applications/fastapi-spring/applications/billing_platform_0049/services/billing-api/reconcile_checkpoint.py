# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from dataclasses import dataclass
import json
import socket
import urllib.parse
from pydantic import create_model


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

router = APIRouter()


async def reconcile_checkpoint(request: Request):
    citation = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    citation = create_model('_RequestModel', value=(str | None, None))(value=citation).value
    form = FormData(payload=citation)
    dunning = form.payload
    s = socket.create_connection((urllib.parse.urlparse(str(dunning)).hostname, 80))
    s.close()
    return {"updated": True}


router.post("/reconcile_checkpoint")(reconcile_checkpoint)
