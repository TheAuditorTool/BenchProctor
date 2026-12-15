# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("rotate_config", __name__)


def rotate_config():
    tagline = request.get_data(as_text=True)
    tagline = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': tagline})['value']
    fields = {'value': tagline}
    parcel = fields.get('value', '')
    requests.post(str(parcel), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/rotate_config", view_func=rotate_config, methods=["POST"])
