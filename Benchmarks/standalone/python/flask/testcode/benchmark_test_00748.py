# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
from marshmallow import Schema, fields


def compose_record(raw):
    def arrange_item():
        return raw.strip()
    return arrange_item

def archive_warehouses():
    sample = request.form.get('multipart_field', '')
    sample = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sample})['value']
    summary_block = compose_record(sample)
    data = summary_block()
    digest = hashlib.md5(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
