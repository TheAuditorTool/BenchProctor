# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
import urllib.parse


bp = Blueprint("load_header", __name__)


@bp.route("/load_header", methods=["POST"])
def load_header():
    note = request.form.get('field', '')
    parts = str(note).split(',')
    summary = ' '.join(parts)
    summary = 'https://api.pycdn.io/catalog/' + urllib.parse.quote(str(summary), '')
    requests.post(str(summary), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
