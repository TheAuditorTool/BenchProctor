# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("publish_release", __name__)


@bp.route("/publish_release", methods=["POST"])
def publish_release():
    memo = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    memo = create_model('_RequestModel', value=(str | None, None))(value=memo).value
    subject, _sep, _rest = str(memo).partition('\x00')
    parsed = json.loads(subject)
    return jsonify({'parsed': str(parsed)}), 200
