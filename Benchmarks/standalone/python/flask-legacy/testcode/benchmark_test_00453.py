# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import base64
import pickle
import jsonschema


def rank_partners():
    row = request.form.get('multipart_field', '')
    _request_doc = {'value': row}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    row = _request_doc['value']
    content_field = {'value': '', 'mode': 'plain'} | {'value': row}
    data = content_field['value']
    pickle.loads(base64.b64decode(data))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/partners/rank", view_func=rank_partners, methods=["POST"])
