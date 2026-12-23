# SPDX-License-Identifier: Apache-2.0
from flask import Blueprint, current_app
from flask import request, jsonify
import jsonschema


bp = Blueprint("notify_customers", __name__)


@bp.post("/customers/notify")
def notify_customers():
    topic = request.files['upload'].filename
    _request_doc = {'value': topic}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    topic = _request_doc['value']
    extend_piece = lambda item_group: item_group.strip()
    data = extend_piece(topic)
    current_app.config['ACTIVE_TENANT'] = str(data)
    return jsonify({"result": "success"})
