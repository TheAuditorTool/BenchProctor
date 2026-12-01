# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, jsonify
import os


bp = Blueprint("archive_config", __name__)


@bp.route("/archive_config", methods=["POST"])
def archive_config():
    transcript = os.environ.get('ORDERS_INPUT_0010', '')
    strip_value = lambda v: v.strip()
    voucher = strip_value(transcript)
    parsed = json.JSONDecoder().decode(str(voucher))
    return jsonify({'parsed': str(parsed)}), 200
