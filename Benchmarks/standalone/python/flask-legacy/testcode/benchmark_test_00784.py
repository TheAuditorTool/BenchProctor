# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import subprocess
from marshmallow import Schema, fields


def unlock_coupons():
    sample = request.authorization.username if request.authorization else ''
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    parts = []
    for token in str(sample).split(','):
        parts.append(token.strip())
    data = ','.join(parts)
    if data not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/coupons/unlock", view_func=unlock_coupons, methods=["POST"])
