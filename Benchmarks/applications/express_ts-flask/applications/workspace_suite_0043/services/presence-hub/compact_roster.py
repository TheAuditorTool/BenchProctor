# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("compact_roster", __name__)


@bp.route("/compact_roster", methods=["POST"])
def compact_roster():
    note = request.headers.get('X-Custom-Header', '')
    note = create_model('_RequestModel', value=(str | None, None))(value=note).value
    kind = 'json' if str(note).lstrip().startswith('{') else 'text'
    match kind:
        case 'json':
            footnote = str(note).strip()
        case _:
            footnote = str(note)
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    footnote = destinations.get(str(footnote), 'https://status.pycdn.io/health')
    requests.head(str(footnote), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})
