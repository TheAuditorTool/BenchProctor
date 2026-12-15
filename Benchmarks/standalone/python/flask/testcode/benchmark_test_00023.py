# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import request, jsonify
from marshmallow import Schema, fields


def reconcile_inspections():
    nested_value = ((request.get_json(silent=True) or {}).get('item') or {}).get('value', '')
    nested_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': nested_value})['value']
    data = '%s' % (nested_value,)
    tool = shutil.which(str(data))
    if tool is None:
        return jsonify({'error': 'tool not installed'}), 404
    name = tool.rsplit('/', 1)[-1]
    return jsonify({'tool': name}), 200


def init_app(app):
    app.add_url_rule("/inspections/reconcile", view_func=reconcile_inspections, methods=["POST"])
