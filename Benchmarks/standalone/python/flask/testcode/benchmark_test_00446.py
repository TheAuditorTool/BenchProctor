# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
from marshmallow import Schema, fields


def recast_batch(raw):
    def adapt_panel():
        return raw.strip()
    return adapt_panel

def duplicate_claims():
    sample = request.form.get('multipart_field', '')
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    section_column = recast_batch(sample)
    data = section_column()
    digest = hashlib.blake2b(str(data).encode(), digest_size=32).hexdigest()
    return jsonify({'digest': str(digest)}), 200


def init_app(app):
    app.add_url_rule("/claims/duplicate", view_func=duplicate_claims, methods=["POST"])
