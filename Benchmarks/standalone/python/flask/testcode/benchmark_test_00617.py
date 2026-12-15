# SPDX-License-Identifier: Apache-2.0
import base64
import json
import os
from flask import Blueprint, jsonify
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding as asym_padding
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("submit_allocations", __name__)


@bp.post("/submit/<path:path_param>", endpoint="allocations_submit")
def submit_allocations(path_param):
    path_value = path_param
    path_value = create_model('_RequestModel', value=(str | None, None))(value=path_value).value
    reader = make_reader(path_value)
    data = reader()
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    header = json.loads(base64.urlsafe_b64decode(header_b64 + '=' * (-len(header_b64) % 4)))
    kid = os.path.basename(str(header.get('kid', '')))
    with open('/etc/app/keys/' + kid + '.pub', 'rb') as fh:
        issuer_key = serialization.load_pem_public_key(fh.read())
    signature = base64.urlsafe_b64decode(signature_b64 + '=' * (-len(signature_b64) % 4))
    issuer_key.verify(signature, (header_b64 + '.' + payload_b64).encode(), asym_padding.PKCS1v15(), hashes.SHA256())
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
