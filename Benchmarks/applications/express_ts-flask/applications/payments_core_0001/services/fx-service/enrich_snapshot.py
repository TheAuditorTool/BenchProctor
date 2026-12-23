# SPDX-License-Identifier: Apache-2.0
import base64
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("enrich_snapshot", __name__)


@bp.route("/enrich_snapshot", methods=["POST"])
def enrich_snapshot():
    phrase = request.cookies.get('session_token', '')
    remittance = base64.b64decode(phrase).decode('utf-8', 'ignore')
    documents = [doc for doc in yaml.safe_load_all(str(remittance))]
    return jsonify({'documents': len(documents)}), 200
