# SPDX-License-Identifier: Apache-2.0
import re
from flask import jsonify
import subprocess
from marshmallow import Schema, fields


def reconcile_assets(path_param):
    passage = path_param
    passage = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': passage})['value']
    quote_entry = str(passage).split(',')
    data = ' '.join(quote_entry)
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/assets/reconcile/<path:path_param>", view_func=reconcile_assets, methods=["POST"])
