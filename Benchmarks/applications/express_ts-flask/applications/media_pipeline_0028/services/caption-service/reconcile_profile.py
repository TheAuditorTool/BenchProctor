# SPDX-License-Identifier: Apache-2.0
import json
from flask import Blueprint, request, jsonify


bp = Blueprint("reconcile_profile", __name__)


def reconcile_profile():
    citation = request.headers.get('Accept', '')
    rendition = ' '.join(str(citation).split())
    documents = [json.loads(line) for line in str(rendition).splitlines() if line.strip()]
    return jsonify({'documents': len(documents)}), 200


bp.add_url_rule("/reconcile_profile", view_func=reconcile_profile, methods=["POST"])
