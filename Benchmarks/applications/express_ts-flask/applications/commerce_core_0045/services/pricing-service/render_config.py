# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import Blueprint, request, jsonify
from pydantic import create_model


bp = Blueprint("render_config", __name__)


def render_config():
    heading = request.headers.get('X-Custom-Header', '')
    heading = create_model('_RequestModel', value=(str | None, None))(value=heading).value
    def normalize(value):
        return value.strip()
    backorder = normalize(heading)
    parsed = yaml.safe_load(backorder)
    return jsonify({'parsed': str(parsed)}), 200


bp.post("/render_config")(render_config)
