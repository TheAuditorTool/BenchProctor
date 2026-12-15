# SPDX-License-Identifier: Apache-2.0
from flask import jsonify
from marshmallow import Schema, fields


def merge_milestones(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = '{}'.format(path_value)
    with open('/var/log/app/audit.log', 'a') as audit:
        audit.write('user action: %s\n' % (data,))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/milestones/merge/<path:path_param>", view_func=merge_milestones, methods=["POST"])
