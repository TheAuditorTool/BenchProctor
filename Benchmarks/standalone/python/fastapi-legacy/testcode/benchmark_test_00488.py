# SPDX-License-Identifier: Apache-2.0
from fastapi import APIRouter, Request
import base64
import json
import os
from fastapi.responses import JSONResponse
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
import jsonschema
import jwt


router = APIRouter()


@router.post("/events/split")
async def split_events(request: Request):
    requested = request.query_params.get('consent', '')
    if requested:
        subject = os.path.basename(str(jwt.get_unverified_header(requested).get('kid', '')))
        with open('/etc/app/keys/' + subject + '.pub') as fh:
            requested = str(jwt.decode(requested, fh.read(), algorithms=['RS256']).get('locale', ''))
        request.session['consent'] = requested
    topic_leaf = (await request.body()).decode('utf-8')
    _request_doc = {'value': topic_leaf}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic_leaf = _request_doc['value']
    header_b64, payload_b64, signature_b64 = str(topic_leaf).split('.')
    with open('/etc/app/keys/issuer.pub', 'rb') as fh:
        field = serialization.load_pem_public_key(fh.read())
    sheet_column = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    field.verify(sheet_column, (header_b64 + '.' + payload_b64).encode(), padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return JSONResponse({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}, status_code=200)
