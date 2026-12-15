# SPDX-License-Identifier: Apache-2.0
import subprocess
import json
from flask import request, jsonify
from pydantic import create_model


def review_channels():
    json_value = (request.get_json(silent=True) or {}).get('payload', '')
    json_value = create_model('_RequestModel', value=(str | None, None))(value=json_value).value
    data = json.loads(json_value).get('value', '')
    subprocess.run('echo ' + str(data), shell=True)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/channels/review", view_func=review_channels, methods=["POST"])
