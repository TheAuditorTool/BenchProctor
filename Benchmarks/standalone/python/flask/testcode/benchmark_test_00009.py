# SPDX-License-Identifier: Apache-2.0
import base64
import json
from flask import Blueprint, request, jsonify
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("pause_quotes", __name__)


@bp.post("/pause", endpoint="quotes_pause")
def pause_quotes():
    basic_user = request.authorization.username if request.authorization else ''
    basic_user = create_model('_RequestModel', value=(str | None, None))(value=basic_user).value
    reader = make_reader(basic_user)
    data = reader()
    header_b64, payload_b64, signature_b64 = str(data).split('.')
    claims = json.loads(base64.urlsafe_b64decode(payload_b64 + '=' * (-len(payload_b64) % 4)))
    return jsonify({'sub': claims.get('sub'), 'admin': claims.get('role') == 'admin'}), 200
