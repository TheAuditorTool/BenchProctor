# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import json
import os
from fastapi.responses import JSONResponse
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding as asym_padding
import jsonschema


router = APIRouter()


async def pause_tasks(request: Request):
    tag_header = (request.headers.getlist('x-tag') or [''])[0]
    _request_doc = {'value': tag_header}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    tag_header = _request_doc['value']
    def values(item):
        yield item
    data = next(values(tag_header))
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    header = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
    kid = os.path.basename(str(header.get('kid', '')))
    with open('/etc/app/keys/' + kid + '.pub', 'rb') as fh:
        issuer_key = serialization.load_pem_public_key(fh.read())
    signature = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    issuer_key.verify(signature, (header_b64 + '.' + payload_b64).encode(), asym_padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)


router.add_api_route("/tasks/pause", pause_tasks, methods=["POST"])
