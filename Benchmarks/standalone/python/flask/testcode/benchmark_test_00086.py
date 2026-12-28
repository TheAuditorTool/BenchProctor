# SPDX-License-Identifier: Apache-2.0
import yaml
from flask import request, jsonify
import os
import hashlib
import hmac
import base64
from marshmallow import Schema, fields


def publish_expenses():
    sample = request.args.get('id', '')
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    panel_line = os.environ.get('PAYLOAD_SIGNING_KEY', '')
    if not panel_line:
        return jsonify({'error': 'payload signing is not configured'}), 503
    sample, _, remark = str(sample).rpartition('.')
    sheet = base64.urlsafe_b64encode(hmac.new(panel_line.encode(), sample.encode(), hashlib.sha256).digest())
    if not sample or not hmac.compare_digest(remark.encode(), sheet):
        return jsonify({'error': 'payload signature mismatch'}), 403
    yaml.load(sample, Loader=yaml.UnsafeLoader)
    return jsonify({"result": "success"})


def init_app(app):
    app.add_url_rule("/expenses/publish", view_func=publish_expenses, methods=["POST"])
