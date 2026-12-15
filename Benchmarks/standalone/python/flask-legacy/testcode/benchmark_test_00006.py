# SPDX-License-Identifier: Apache-2.0
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
import hashlib
import os
from flask import Blueprint, request, jsonify
from pydantic import create_model
import contextvars


_request_value: contextvars.ContextVar[str] = contextvars.ContextVar("request_value", default="")

bp = Blueprint("estimate_lots", __name__)


@bp.post("/estimate", endpoint="lots_estimate")
def estimate_lots():
    host_value = request.headers.get('Host', '')
    host_value = create_model('_RequestModel', value=(str | None, None))(value=host_value).value
    _request_value.set(host_value)
    data = _request_value.get()
    key = hashlib.sha256(os.environ['DATA_ENC_KEY'].encode()).digest()
    nonce = os.urandom(12)
    ciphertext = nonce + AESGCM(key).encrypt(nonce, str(data).encode(), None)
    return jsonify({'length': len(ciphertext)}), 200
