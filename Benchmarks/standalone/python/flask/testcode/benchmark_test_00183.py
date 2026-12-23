# SPDX-License-Identifier: Apache-2.0
import re
from flask import request, jsonify
import subprocess
from marshmallow import Schema, fields


def pin_bids():
    basic_user = request.authorization.username if request.authorization else ''
    basic_user = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': basic_user})['value']
    data = '{}'.format(basic_user)
    if not re.fullmatch("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$", data):
        return jsonify({'error': 'forbidden'}), 400
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/bids/pin", view_func=pin_bids, methods=["POST"])
