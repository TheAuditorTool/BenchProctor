# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
from urllib.parse import unquote
import socket
import urllib.parse
import jsonschema


router = APIRouter()


async def validate_manifest(request: Request):
    transcript = (await request.form()).get('field', '')
    _request_doc = {'value': transcript}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    transcript = _request_doc['value']
    backorder = unquote(transcript)
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
        sock.sendto(b'ping', (urllib.parse.urlparse(str(backorder)).hostname, 80))
    return {"updated": True}


router.post("/validate_manifest")(validate_manifest)
