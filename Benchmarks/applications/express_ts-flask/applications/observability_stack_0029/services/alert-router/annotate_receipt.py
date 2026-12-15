# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify


bp = Blueprint("annotate_receipt", __name__)


def annotate_receipt():
    tagline = request.form.get('multipart_field', '')
    gauge, _sep, _rest = str(tagline).partition('\x00')
    destinations = {'status': 'https://status.pycdn.io/health', 'catalog': 'https://api.pycdn.io/catalog'}
    cohort = destinations.get(str(gauge), 'https://status.pycdn.io/health')
    requests.head(str(cohort), allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/annotate_receipt", view_func=annotate_receipt, methods=["POST"])
