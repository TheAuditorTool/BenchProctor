# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("format_digest", __name__)


def format_digest():
    transcript = request.get_data(as_text=True)
    transcript = create_model('_RequestModel', value=(str | None, None))(value=transcript).value
    byline = ','.join(map(str.strip, str(transcript).split(',')))
    parsed = yaml.safe_load(byline)
    return jsonify({'parsed': str(parsed)}), 200


bp.add_url_rule("/format_digest", view_func=format_digest, methods=["POST"])
