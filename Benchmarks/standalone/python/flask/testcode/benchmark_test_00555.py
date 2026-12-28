# SPDX-License-Identifier: Apache-2.0
import json
from flask import request, jsonify
from pydantic import create_model


def hold_fleets():
    draft = request.headers.get('X-Custom-Header', '')
    draft = create_model('_RequestModel', value=(str | None, None))(value=draft).value
    data = [panel_block for panel_block in [draft, None] if panel_block is not None][0]
    snapshot = json.JSONDecoder().decode(str(data))
    return jsonify({'parsed': str(snapshot)}), 200


def init_app(app):
    app.add_url_rule("/fleets/hold", view_func=hold_fleets, methods=["POST"])
