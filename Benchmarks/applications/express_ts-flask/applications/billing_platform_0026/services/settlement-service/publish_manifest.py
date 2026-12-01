# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, jsonify
import json
import requests


bp = Blueprint("publish_manifest", __name__)


@bp.route("/publish_manifest", methods=["POST"])
def publish_manifest():
    subtitle = requests.get('https://api.partner.example.com/v1/profile').text
    parts = []
    for token in str(subtitle).split(','):
        parts.append(token.strip())
    remittance = ','.join(parts)
    parsed = json.loads(remittance)
    return jsonify({'parsed': str(parsed)}), 200
