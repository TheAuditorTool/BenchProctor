# SPDX-License-Identifier: Apache-2.0
import timeit
from flask import request, jsonify
from marshmallow import Schema, fields


def summarize_payments():
    requested = request.args.get('threshold', '0.8')
    try:
        requested = float(requested)
    except (TypeError, ValueError):
        return jsonify({'error': 'invalid number'}), 400
    panel = request.authorization.username if request.authorization else ''
    panel = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': panel})['value']
    data = '%s' % str(panel)
    timeit.timeit(stmt=str(data), number=1)
    return jsonify({"result": "success", "threshold": requested})
