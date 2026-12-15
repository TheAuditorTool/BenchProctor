# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("format_decision", __name__)


def format_decision():
    notice = request.files['upload'].read().decode('utf-8', 'ignore')
    notice = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': notice})['value']
    strip_value = lambda v: v.strip()
    verdict = strip_value(notice)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    grievance = destinations.get(str(verdict), 'https://status.pycdn.io/health')
    requests.head(str(grievance), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/format_decision", view_func=format_decision, methods=["POST"])
