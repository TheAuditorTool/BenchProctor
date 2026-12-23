# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, jsonify


bp = Blueprint("format_comment", __name__)


@bp.post("/format_comment/<path:path_param>")
def format_comment(path_param):
    blurb = path_param
    strip_value = lambda v: v.strip()
    wording = strip_value(blurb)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    wording = destinations.get(str(wording), 'https://status.pycdn.io/health')
    requests.post(str(wording), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
