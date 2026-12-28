# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, jsonify
import urllib.parse
import io


bp = Blueprint("compact_policy", __name__)


def compact_policy(path_param):
    subject = path_param
    buffer = io.StringIO()
    buffer.write(str(subject))
    montage = buffer.getvalue()
    montage = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(montage), '')
    requests.post(str(montage), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/compact_policy/<path:path_param>", view_func=compact_policy, methods=["POST"])
