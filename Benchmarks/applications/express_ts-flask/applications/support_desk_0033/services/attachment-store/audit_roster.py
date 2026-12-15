# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, jsonify
import urllib.parse


bp = Blueprint("audit_roster", __name__)


def audit_roster(path_param):
    tagline = path_param
    pending = list(str(tagline).split(','))
    collected = []
    while pending:
        collected.append(pending.pop(0).strip())
    inquiry = ','.join(collected)
    grievance = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(inquiry), '')
    requests.post(str(grievance), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/audit_roster/<path:path_param>", view_func=audit_roster, methods=["POST"])
