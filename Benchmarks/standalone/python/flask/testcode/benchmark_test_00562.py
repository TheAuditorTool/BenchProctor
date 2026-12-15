# SPDX-License-Identifier: Apache-2.0
import os
from flask import request, jsonify
import re
from marshmallow import Schema, fields


def reopen_shifts():
    forwarded_host = request.headers.get('X-Forwarded-Host', '')
    forwarded_host = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': forwarded_host})['value']
    data = '%s' % (forwarded_host,)
    if not re.fullmatch("^(asc|desc|name|created)$", str(data)):
        return jsonify({'error': 'forbidden'}), 400
    processed = data
    os.unlink('/var/app/data/' + str(processed))
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/shifts/reopen", view_func=reopen_shifts, methods=["POST"])
