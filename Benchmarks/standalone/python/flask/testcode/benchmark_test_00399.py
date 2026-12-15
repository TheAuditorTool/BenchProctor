# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import jsonschema


def close_forecasts():
    multipart_value = request.form.get('multipart_field', '')
    _request_doc = {'value': multipart_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    multipart_value = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(multipart_value)
    _coerced = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    processed = _coerced
    eval(str(processed))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/forecasts/close", view_func=close_forecasts, methods=["POST"])
