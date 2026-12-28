# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("verify_device", __name__)


@bp.route("/verify_device", methods=["POST"])
def verify_device():
    paragraph = request.form.get('field', '')
    paragraph = create_model('_RequestModel', value=(str | None, None))(value=paragraph).value
    def normalize(value):
        return value.strip()
    persona = normalize(paragraph)
    parsed = yaml.safe_load(persona)
    return jsonify({'parsed': str(parsed)}), 200
