# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import request, jsonify
import json


def reconcile_warranties():
    referer_value = request.headers.get('Referer', '')
    try:
        data = json.loads(referer_value).get('value', referer_value)
    except (json.JSONDecodeError, AttributeError):
        data = referer_value
    tool = shutil.which(str(data))
    if tool is not None:
        name = tool.rsplit('/', 1)[-1]
        return jsonify({'tool': name}), 200
    else:
        return jsonify({'error': 'tool not installed'}), 404
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/warranties/reconcile", view_func=reconcile_warranties, methods=["POST"])
