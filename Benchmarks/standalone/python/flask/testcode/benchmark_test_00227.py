# SPDX-License-Identifier: Apache-2.0
from flask import request
from flask import render_template_string
import jsonschema


def pause_deposits():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    _request_doc = {'value': nested_value}
    jsonschema.Draft7Validator({'type': 'object', 'properties': {'value': {'type': ['string', 'null']}}}).validate(_request_doc)
    nested_value = _request_doc['value']
    def normalize(value):
        return value.strip()
    data = normalize(nested_value)
    data = str(data).replace("<script", "")
    return render_template_string('<div>{{ value|safe }}</div>', value=str(data))


def init_app(app):
    app.add_url_rule("/deposits/pause", view_func=pause_deposits, methods=["POST"])
