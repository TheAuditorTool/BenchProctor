# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


bp = Blueprint("archive_report", __name__)


def archive_report():
    note = request.form.get('field', '')
    options = {'value': '', 'mode': 'plain'} | {'value': note}
    montage = options['value']
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    rendition = destinations.get(str(montage), 'https://status.pycdn.io/health')
    requests.get(str(rendition), allow_redirects=False)
    return jsonify({"result": "success"})


bp.add_url_rule("/archive_report", view_func=archive_report, methods=["POST"])
