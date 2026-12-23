# SPDX-License-Identifier: Apache-2.0
import requests
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("annotate_policy", __name__)


def annotate_policy():
    passage = request.get_data(as_text=True)
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    persona = '%s' % (passage,)
    requests.post(str(persona), json={'event': 'export.completed'}, allow_redirects=False, timeout=5)
    return jsonify({"result": "success"})


bp.add_url_rule("/annotate_policy", view_func=annotate_policy, methods=["POST"])
