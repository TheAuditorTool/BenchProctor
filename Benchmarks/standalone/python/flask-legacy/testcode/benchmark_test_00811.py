# SPDX-License-Identifier: Apache-2.0
from flask import jsonify
import subprocess
from marshmallow import Schema, fields


def summarize_lots(path_param):
    section = path_param
    section = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': section})['value']
    data = ' '.join(str(section).split())
    subprocess.run(['sh'], input='ls -l -- ' + str(data), text=True, capture_output=True)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/lots/summarize/<path:path_param>", view_func=summarize_lots, methods=["POST"])
