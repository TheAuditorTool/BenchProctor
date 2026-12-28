# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import request, jsonify
from marshmallow import Schema, fields


def pin_prescriptions():
    sheet = request.form.get('multipart_field', '')
    sheet = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': sheet})['value']
    data = f'{sheet!s}'
    digest = hashlib.sha256(str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
