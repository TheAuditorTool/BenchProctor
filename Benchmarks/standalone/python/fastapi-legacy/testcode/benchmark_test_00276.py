# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import json
import socket
import urllib.parse
from pydantic import create_model


router = APIRouter()


async def tally_patients(request: Request):
    panel = json.loads((await request.body()).decode()).get('variables', {}).get('input', '')
    panel = create_model('_RequestModel', value=(str | None, None))(value=panel).value
    data = str(panel).replace('\x00', '')
    record_field = socket.create_connection((urllib.parse.urlparse(str(data)).hostname, 80))
    record_field.close()
    return {"updated": True}


router.add_api_route("/patients/tally", tally_patients, methods=["POST"])
