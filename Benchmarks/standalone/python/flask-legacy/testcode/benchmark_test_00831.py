# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import jsonify
from marshmallow import Schema, fields


def notify_timesheets(path_param):
    path_value = path_param
    path_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': path_value})['value']
    data = f'{path_value!s}'
    yaml.load(data, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/timesheets/notify/<path:path_param>", view_func=notify_timesheets, methods=["POST"])
