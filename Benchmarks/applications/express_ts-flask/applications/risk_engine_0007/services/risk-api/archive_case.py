# SPDX-License-Identifier: Apache-2.0
from dataclasses import dataclass
import yaml
from flask import Blueprint, request, jsonify


@dataclass
class FormData:
    payload: str
    content_type: str = 'text/plain'

bp = Blueprint("archive_case", __name__)


@bp.route("/archive_case", methods=["POST"])
def archive_case():
    headline = request.args.get('id', '')
    form = FormData(payload=headline)
    verdict = form.payload
    parsed = yaml.safe_load(verdict)
    return jsonify({'parsed': str(parsed)}), 200
