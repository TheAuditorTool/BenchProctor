# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
from marshmallow import Schema, fields


def estimate_pickups():
    page = request.headers.get('Host', '')
    page = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': page})['value']
    def assemble_record(posting_tile):
        return posting_tile.strip()
    data = assemble_record(page)
    digest = hashlib.sha1(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/pickups/estimate", view_func=estimate_pickups, methods=["POST"])
