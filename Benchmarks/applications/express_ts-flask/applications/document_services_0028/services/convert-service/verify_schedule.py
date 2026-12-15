# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


bp = Blueprint("verify_schedule", __name__)


def verify_schedule():
    note = request.form.get('multipart_field', '')
    addendum = str(note).replace('\x00', '')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    dossier = destinations.get(str(addendum), 'https://status.pycdn.io/health')
    requests.post(str(dossier), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.post("/verify_schedule")(verify_schedule)
