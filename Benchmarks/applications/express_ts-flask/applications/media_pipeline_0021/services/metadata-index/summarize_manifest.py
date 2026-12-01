# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify


bp = Blueprint("summarize_manifest", __name__)


@bp.route("/summarize_manifest", methods=["POST"])
def summarize_manifest():
    citation = request.headers.get('X-Custom-Header', '')
    parts = []
    for token in str(citation).split(','):
        parts.append(token.strip())
    montage = ','.join(parts)
    parsed = yaml.safe_load(montage)
    return jsonify({'parsed': str(parsed)}), 200
