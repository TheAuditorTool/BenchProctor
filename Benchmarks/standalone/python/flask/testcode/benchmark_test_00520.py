# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import SHA3_256
from flask import Blueprint, request, jsonify
from pydantic import create_model


def make_reader(raw):
    def read():
        return raw.strip()
    return read

bp = Blueprint("submit_balances", __name__)


@bp.post("/balances/submit")
def submit_balances():
    referer_value = request.headers.get('Referer', '')
    referer_value = create_model('_RequestModel', value=(str | None, None))(value=referer_value).value
    reader = make_reader(referer_value)
    data = reader()
    digest = SHA3_256.new(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
