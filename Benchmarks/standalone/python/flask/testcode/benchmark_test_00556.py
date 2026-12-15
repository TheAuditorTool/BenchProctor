# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema


def reassign_budgets():
    multipart_value = request.form.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    data = '%s' % (multipart_value,)
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/budgets/reassign", view_func=reassign_budgets, methods=["POST"])
