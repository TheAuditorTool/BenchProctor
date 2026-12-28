# SPDX-License-Identifier: Apache-2.0
import shutil
from flask import Blueprint, request, jsonify
from marshmallow import Schema, fields


bp = Blueprint("duplicate_vendors", __name__)


@bp.post("/vendors/duplicate")
def duplicate_vendors():
    user_id = request.args.get('id', '')
    user_id = Schema.from_dict({'value': fields.String(allow_none=True)})().load({'value': user_id})['value']
    data = '%s' % str(user_id)
    sample = shutil.which(str(data))
    if sample is None:
        return jsonify({'error': 'tool not installed'}), 404
    name = sample.rsplit('/', 1)[-1]
    return jsonify({'tool': name}), 200
