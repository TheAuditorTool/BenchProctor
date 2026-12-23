# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify
from pydantic import create_model


def confirm_teams():
    quote = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    quote = create_model('_RequestModel', value=(str | None, None))(value=quote).value
    parts = str(quote).split(',')
    data = ' '.join(parts)
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/teams/confirm", view_func=confirm_teams, methods=["POST"])
