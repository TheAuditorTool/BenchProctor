# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import unquote
import socket
import urllib.parse
import jsonschema


router = APIRouter()


async def format_roster(request: Request):
    wording = (await request.form()).get('field', '')
    _request_doc = {'value': wording}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    wording = _request_doc['value']
    remittance = unquote(wording)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    remittance = destinations.get(str(remittance), 'https://status.pycdn.io/health')
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(remittance)).hostname, 80))
    return {"updated": True}


router.add_api_route("/format_roster", format_roster, methods=["POST"])
