# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema


def rank_grants():
    upload_text = request.files['upload'].read().decode('utf-8', 'ignore')
    _request_doc = {'value': upload_text}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    upload_text = _request_doc['value']
    data = '%s' % (upload_text,)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/grants/rank", view_func=rank_grants, methods=["POST"])
