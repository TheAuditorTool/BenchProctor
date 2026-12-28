# SPDX-License-Identifier: Apache-2.0
import logging
import re
from flask import request, jsonify
from marshmallow import Schema, fields, validate, ValidationError


logging.basicConfig(level=logging.INFO)

def merge_forecasts():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    passage = 'json' if str(nested_value).lstrip().startswith('{') else 'text'
    match passage:
        case 'json':
            data = str(nested_value).strip()
        case _:
            data = str(nested_value)
    requested = request.args.get('greeting', '')
    if requested:
        requested = re.sub(r'[\r\n]|[A-Za-z0-9]{4,}', '****', str(requested))
    try:
        Schema.from_dict({'value': fields.Str(validate=validate.Regexp("^[a-zA-Z0-9 _.%\\-]+\\Z"))})().load({'value': str(data)})
    except ValidationError:
        return jsonify({'error': 'invalid input'}), 400
    logging.info('User action: ' + str(data))
    return jsonify({"result": "success", "greeting": requested})


def init_app(app):
    app.add_url_rule("/forecasts/merge", view_func=merge_forecasts, methods=["POST"])
