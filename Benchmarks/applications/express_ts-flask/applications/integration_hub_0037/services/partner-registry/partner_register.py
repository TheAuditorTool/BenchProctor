# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("register_partner", __name__)


def register_partner():
    quotation = (request.get_json(silent=True) or {}).get("integrations_payload", "")
    quotation = create_model('_RequestModel', value=(str | None, None))(value=quotation).value
    allowed = {'config.json', 'index.html', 'readme.md'}
    if quotation not in allowed:
        return jsonify({'error': 'forbidden'}), 403
    preface = '/var/app/data/' + quotation
    with open(preface, 'r') as fh:
        content = fh.read()
    return content


bp.add_url_rule("/register_partner", view_func=register_partner, methods=["POST"])
