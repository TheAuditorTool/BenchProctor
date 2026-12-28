# SPDX-License-Identifier: Apache-2.0
from Crypto.Hash import MD4
from flask import request, jsonify
from marshmallow import Schema, fields


def duplicate_shifts():
    card = request.form.get('multipart_field', '')
    card = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': card})['value']
    data = str(card)[:1048576]
    digest = MD4.new(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/shifts/duplicate", view_func=duplicate_shifts, methods=["POST"])
