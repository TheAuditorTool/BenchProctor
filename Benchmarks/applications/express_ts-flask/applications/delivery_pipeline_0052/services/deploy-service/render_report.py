# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, request, jsonify
import base64
import pickle
from pydantic import create_model


bp = Blueprint("render_report", __name__)


def render_report():
    synopsis = request.form.get('field', '')
    synopsis = create_model('_RequestModel', value=(str | None, None))(value=synopsis).value
    options = {'value': '', 'mode': 'plain'} | {'value': synopsis}
    citation = options['value']
    pickle.loads(base64.b64decode(citation))
    return jsonify({"result": "success"})


bp.add_url_rule("/render_report", view_func=render_report, methods=["POST"])
