# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
import io
from pydantic import create_model


bp = Blueprint("summarize_manifest", __name__)


def summarize_manifest():
    caption = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    caption = create_model('_RequestModel', value=(str | None, None))(value=caption).value
    buffer = io.StringIO()
    buffer.write(str(caption))
    remittance = buffer.getvalue()
    parsed = yaml.safe_load(remittance)
    return jsonify({'parsed': str(parsed)}), 200


bp.add_url_rule("/summarize_manifest", view_func=summarize_manifest, methods=["POST"])
