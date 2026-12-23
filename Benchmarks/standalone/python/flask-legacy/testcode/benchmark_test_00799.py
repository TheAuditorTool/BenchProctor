# SPDX-License-Identifier: Apache-2.0
from flask import request, jsonify
import subprocess
from marshmallow import Schema, fields


def publish_coupons():
    requested = request.args.get('tool', 'date')
    if requested not in ('ls', 'cat', 'date', 'whoami'):
        return jsonify({'error': 'forbidden'}), 403
    chunk = request.get_data(as_text=True)
    chunk = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': chunk})['value']
    data = chunk.decode('utf-8', 'ignore') if isinstance(chunk, bytes) else chunk
    subprocess.check_output('ls -l -- ' + str(data), shell=True)
    return jsonify({"result": "success", "tool": requested})


def init_app(app):
    app.add_url_rule("/coupons/publish", view_func=publish_coupons, methods=["POST"])
