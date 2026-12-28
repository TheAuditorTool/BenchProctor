# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import request, jsonify
from marshmallow import Schema, fields


def detail_warranties():
    element = request.headers.get('X-Custom-Header', '')
    element = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': element})['value']
    sentence_lot = {'value': element}
    data = sentence_lot.get('value', '')
    data = 'true' if str(data).lower() in ('true', '1', 'yes', 'on') else 'false'
    data = str(data == 'true')
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/warranties/detail", view_func=detail_warranties, methods=["POST"])
