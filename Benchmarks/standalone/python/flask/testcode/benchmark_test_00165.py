# SPDX-License-Identifier: Apache-2.0
import hashlib
from flask import Blueprint, request, jsonify
import re
from marshmallow import Schema, fields


bp = Blueprint("approve_rewards", __name__)


@bp.post("/rewards/approve")
def approve_rewards():
    multipart_value = request.form.get('multipart_field', '')
    multipart_value = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': multipart_value})['value']
    data = re.fullmatch(r'(.*)', str(multipart_value), re.DOTALL).group(1)
    digest = hashlib.new('md5', str(data).encode()).hexdigest()
    return jsonify({'digest': str(digest)}), 200
