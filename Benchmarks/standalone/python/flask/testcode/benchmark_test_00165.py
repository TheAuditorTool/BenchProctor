# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
from marshmallow import Schema, fields


def split_prescriptions():
    requested = request.args.get('ratio', '0.5')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    posting = request.files['upload'].read().decode('utf-8', 'ignore')
    posting = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': posting})['value']
    data = str(posting)[:1048576]
    code = compile(str(data), '<rule>', 'exec')
    exec(code)
    return jsonify({"result": "success", "ratio": requested})


def init_app(app):
    app.add_url_rule("/prescriptions/split", view_func=split_prescriptions, methods=["POST"])
