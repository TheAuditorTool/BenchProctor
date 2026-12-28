# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("restore_terms", __name__)


@bp.post("/restore", endpoint="terms_restore")
def restore_terms():
    requested = request.args.get('area', 'orders')
    entry = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    requested = entry.get(str(requested), 'https://status.pycdn.io/health')
    draft_part = request.files['upload'].filename
    draft_part = create_model('_RequestModel', value=(str | None, None))(value=draft_part).value
    def tidy_record(field):
        return field.strip()
    data = tidy_record(draft_part)
    entry = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    data = entry.get(str(data), 'https://status.pycdn.io/health')
    requests.head(str(data), allow_redirects=False, timeout=5)
    return jsonify({"result": "success", "area": requested})
